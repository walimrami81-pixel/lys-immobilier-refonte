/* Reçoit les demandes de l'assistant du site et les transmet au CRM.
   Réglages : CRM_WEBHOOK_URL (obligatoire), CRM_WEBHOOK_TOKEN (facultatif).
   Aucune donnée personnelle ne doit apparaître dans les journaux. */
const TAILLE_MAX = 32 * 1024;
const DELAI_MAX = 8000;

/* ---- SEUL ENDROIT À ADAPTER AU CRM ----
   `demande` est déjà nettoyée. Changer ici les noms de champs, les en-têtes, etc.
   Doit renvoyer la réponse HTTP du CRM. */
function versCRM(demande, { url, jeton, signal }) {
  const entetes = { 'Content-Type': 'application/json', 'Idempotency-Key': demande.id };
  if (jeton) entetes.Authorization = /\s/.test(jeton) ? jeton : `Bearer ${jeton}`;
  // redirect manuel : une redirection peut perdre la demande tout en répondant 200.
  return fetch(url, { method: 'POST', headers: entetes, body: JSON.stringify(demande), redirect: 'manual', signal });
}

const reponse = (statut, corps, entetes = {}) =>
  Response.json(corps, { status: statut, headers: { 'Cache-Control': 'no-store', ...entetes } });
const refus = (statut, erreur, entetes) => reponse(statut, { ok: false, erreur }, entetes);

const texte = (v, max) =>
  typeof v === 'string' || typeof v === 'number'
    ? String(v).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, ' ').trim().slice(0, max)
    : '';
const ligne = (v, max) => texte(v, max).replace(/\s+/g, ' ');
const liste = (v, nombre, max) =>
  Array.isArray(v) ? v.slice(0, nombre).map(x => ligne(x, max)).filter(Boolean) : [];

function nettoie(b) {
  const tel = ligne(b.tel, 40).replace(/[^\d+ ]/g, '').trim();
  const chiffres = tel.replace(/\D/g, '').length;
  const date = typeof b.date === 'string' ? new Date(b.date) : new Date(NaN);
  const page = ligne(b.page, 300);
  return {
    nom: ligne(b.nom, 120),
    tel: chiffres ? tel : '', // « - » : le visiteur a passé l'étape
    telComplet: chiffres >= 9 && chiffres <= 15,
    type: ligne(b.type, 60),
    ville: ligne(b.ville, 80),
    usage: ligne(b.usage, 80),
    budget: ligne(b.budget, 80),
    delai: ligne(b.delai, 80),
    surface: ligne(b.surface, 40),
    projet: ligne(b.projet, 120),
    projets: liste(b.projets, 20, 120),
    souhait: ligne(b.souhait, 200),
    questions: liste(b.questions, 20, 1000),
    message: texte(b.message, 5000),
    page: page.startsWith('/') ? page : '',
    date: isNaN(date) ? '' : date.toISOString(),
  };
}

function memeOrigine(req) {
  try {
    const hote = req.headers.get('host') || new URL(req.url).host;
    return new URL(req.headers.get('origin')).host === hote;
  } catch {
    return false;
  }
}

/* Lit le corps sans jamais garder plus que la limite. null : trop gros. */
async function lisCorps(req) {
  if (Number(req.headers.get('content-length')) > TAILLE_MAX) return null;
  if (!req.body) return '';
  const morceaux = [];
  let taille = 0;
  for await (const m of req.body) {
    taille += m.length;
    if (taille > TAILLE_MAX) return null;
    morceaux.push(m);
  }
  return Buffer.concat(morceaux).toString('utf8');
}

function adresseCRM() {
  try {
    const u = new URL((process.env.CRM_WEBHOOK_URL || '').trim());
    const local = u.hostname === '127.0.0.1' || u.hostname === 'localhost';
    return u.protocol === 'https:' || (local && u.protocol === 'http:') ? u.href : null;
  } catch {
    return null;
  }
}

/* Deux essais au plus. On ne réessaie que si une nouvelle tentative peut réussir. */
async function transmets(demande, url) {
  const jeton = (process.env.CRM_WEBHOOK_TOKEN || '').trim();
  for (let essai = 1; essai <= 2; essai++) {
    let motif;
    let definitif = false;
    try {
      const r = await versCRM(demande, { url, jeton, signal: AbortSignal.timeout(DELAI_MAX) });
      await r.body?.cancel().catch(() => {});
      if (r.ok) return true;
      motif = `HTTP ${r.status}`;
      definitif = r.status < 500 && r.status !== 429 && r.status !== 408;
    } catch (e) {
      motif = e?.name === 'TimeoutError' ? 'délai dépassé' : 'connexion impossible';
    }
    console.error(`demande ${demande.id} : CRM, essai ${essai}, ${motif}`);
    if (definitif) break;
  }
  return false;
}

export default {
  async fetch(req) {
    if (req.method !== 'POST') return refus(405, 'Méthode non autorisée.', { Allow: 'POST' });
    if (!memeOrigine(req)) return refus(403, 'Origine non autorisée.');
    if (!/^application\/json\s*(;|$)/i.test(req.headers.get('content-type') || ''))
      return refus(415, 'Format attendu : JSON.');

    let brut;
    try {
      const corps = await lisCorps(req);
      if (corps === null) return refus(413, 'Demande trop volumineuse.');
      brut = JSON.parse(corps);
    } catch {
      return refus(400, 'JSON illisible.');
    }
    if (!brut || typeof brut !== 'object' || Array.isArray(brut)) return refus(400, 'JSON illisible.');
    if (brut.site) return refus(400, 'Demande refusée.'); // champ piège, invisible pour un humain

    const propre = nettoie(brut);
    if (!propre.nom || !(propre.tel || propre.message))
      return refus(422, 'Il faut un nom, et un téléphone ou un message.');

    const url = adresseCRM();
    if (!url) {
      console.error('CRM_WEBHOOK_URL absente ou invalide : demande non enregistrée');
      return refus(503, 'CRM non configuré : la demande n’a pas été enregistrée.');
    }
    const demande = { id: crypto.randomUUID(), recueLe: new Date().toISOString(), ...propre };
    return (await transmets(demande, url))
      ? reponse(200, { ok: true, id: demande.id })
      : refus(502, 'Le CRM ne répond pas : la demande n’a pas été enregistrée.');
  },
};

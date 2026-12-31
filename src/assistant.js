// « Trouver mon projet » : une conversation dans un grand pop-up, puis WhatsApp.
{
const D=__DONNEES__;
const racine=document.currentScript?.dataset.r||'./',calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lien=u=>window.lysGo?'#/'+u:racine+u,image=n=>window.lysSrc?lysSrc(n):racine+'img/'+n+'.webp';
const E=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const tr=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,FL=tr('M5 12h14M13 6l6 6-6 6'),X=tr('M6 6l12 12M18 6L6 18'),RET=tr('M19 12H5M11 6l-6 6 6 6');
window.lysCrm=d=>D.crm?fetch(D.crm,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({...d,page:location.pathname,date:new Date().toISOString()})}).then(x=>x.ok,()=>false):Promise.resolve(false);

/* Les questions, dans l'ordre : texte affiché, valeur, précision */
const Q=[
 ['usage','Quel est votre objectif ?',[['Y habiter','Y habiter','Ma résidence principale'],['Investir','Investir','Acheter pour louer'],['Les vacances','Les vacances','Un pied-à-terre au Maroc'],['Ouvrir un commerce','Ouvrir un commerce','Magasin, bureau ou hôtel']],'une villa à Marrakech pour louer'],
 ['type','Quel bien vous intéresse ?',[['Un appartement','appartement','Du studio au trois chambres'],['Une villa','villa','Déjà construite, avec jardin'],['Un terrain','terrain','Pour bâtir à votre goût'],['Un commerce','commerce','En pied d’immeuble ou à bâtir']],'un studio près de la mer'],
 ['ville','Dans quelle ville ?',[['Casablanca et autour','Casablanca','Dar Bouazza, Bouskoura, Berrechid'],['Marrakech','Marrakech','Entre les golfs et l’Atlas'],['Les deux me vont','Casablanca ou Marrakech','Montrez-moi tout']],'à Dar Bouazza, côté plage'],
 ['budget','Quel est votre budget ?',[['Moins de 300 000 DH'],['300 000 à 700 000 DH'],['700 000 à 1,5 million'],['Plus de 1,5 million'],['Je ne sais pas encore']],'autour de 900 000 DH']];
const NOM={appartement:'un appartement',villa:'une villa',terrain:'un terrain',commerce:'un commerce'};
const PROFIL={usage:['Objectif','maison'],type:['Bien','immeuble'],ville:['Ville','li'],budget:['Budget','piece']};
const PORT={appartement:'r-appartement',villa:'r-villa',terrain:'r-terrain',commerce:'r-commerce',Casablanca:'v-dar',Marrakech:'v-mar'};
const ENVOI='<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5.500M5.800 11.500L12 5.200l6.200 6.300"/></svg></i>',CRAY=tr('M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19z'),AV=tr('M14.500 6l-6 6 6 6'),AP=tr('M9.500 6l6 6-6 6'),RE=tr('M4 12a8 8 0 1 0 2.600-5.900M4 4v4.500h4.500'),TEL=tr('M7 4h3l1.500 4-2 1.500a11 11 0 0 0 5 5l1.500-2 4 1.500v3a2 2 0 0 1-2 2A16 16 0 0 1 5 6a2 2 0 0 1 2-2z');
const sur=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let r={},dit={},notes=[],pas=0,souhait='',avant=null,tour=0;

const M=E('dialog','trouve',`<div class="ver"><div class="enl"><i class="vert"></i><span class="lng">Nos conseillers sont disponibles 24h/24, 7j/7</span><span class="crt">Conseillers disponibles 24h/24</span><a href="https://wa.me/${D.wa}" target="_blank" rel="noopener">Leur écrire</a></div><header><img src="${image('logo-marine')}" alt="Lys Immobilier"><i class="jauge" aria-hidden="true"></i><a class="ron" href="tel:+212522951213" aria-label="Appeler le 05 22 95 12 13">${TEL}</a><button type="button" class="ron fx2" aria-label="Fermer">${X}</button></header>
<div class="cadre2"><div class="cv"><div class="fil2" role="log" aria-live="polite"></div><form class="saisie2"><input name="q" autocomplete="off" maxlength="300" aria-label="Votre réponse en quelques mots" placeholder="Ou répondez ici en quelques mots"><button aria-label="Envoyer">${ENVOI}</button></form></div>
<aside class="prf"><p class="mp">Mon profil</p><div class="li2"></div><button type="button" class="rezo">${RE}Recommencer à zéro</button></aside></div></div>`);
document.body.append(M);
const fil=M.querySelector('.fil2'),libre=M.querySelector('.saisie2');
const lance=E('button','lance',D.nuage);lance.type='button';lance.setAttribute('aria-label','Trouver mon projet, quelques questions');document.body.append(lance);

const region=v=>v==='Marrakech'?v:'Casablanca';
const convient=()=>{const l=D.projets.map(p=>{let n=0;if(p.types.includes(r.type))n+=20;if(!r.ville||/ ou /.test(r.ville)||r.ville===region(p.ville))n+=10;if(/^Moins/.test(r.budget)&&p.slug==='abraj-al-mouhit')n+=6;if(r.projet===p.nom)n+=50;return[n,p]}).sort((a,b)=>b[0]-a[0]);const b=l.filter(x=>x[0]>=30);return{ok:!!b.length,l:(r.projet?l.slice(0,1):b.length?b:l.filter(x=>x[0]>=20)).slice(0,3).map(x=>x[1])}};
const message=(nom,tel,l)=>[`Bonjour, je suis ${nom}.`,'Mon numéro : '+tel,r.projet?'Projet : '+r.projet:r.type&&'Je cherche '+NOM[r.type],!r.projet&&r.ville&&'Région : '+r.ville,r.usage&&'Objectif : '+r.usage.toLowerCase(),r.budget&&'Budget : '+r.budget.replace(/^./,c=>c.toLowerCase()),!r.projet&&l.length&&'Projets proposés : '+l.map(p=>p.nom).join(', '),notes.length&&'Précisions : '+notes.join(' / '),souhait&&'Je souhaite '+souhait+'.'].filter(Boolean).join('\n');
const pourquoi=()=>`${NOM[r.type][0].toUpperCase()+NOM[r.type].slice(1)}, ${r.ville==='Marrakech'?'à Marrakech':r.ville==='Casablanca'?'près de Casablanca':'à Casablanca ou Marrakech'}.`;

/* Une réponse écrite à la main : on y reconnaît le bien, la ville, le budget, l'usage et le délai */
const comprend=(t,cle)=>{const s=t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' '),o={},f=(k,l)=>{for(const[x,v]of l)if(x.test(s)){o[k]=v;return}};
 const q=Q.find(q=>q[0]===cle);if(/^\s*[1-9]\s*$/.test(s)&&q[2][+s-1]){const c=q[2][+s-1];return{[cle]:c[1]||c[0]}}
 f('type',[[/\b(appart\w*|studio|duplex|f[2-5]|chambres?)\b/,'appartement'],[/\b(villas?|maisons?|riad)\b/,'villa'],[/\b(terrains?|lots?|parcelles?)\b/,'terrain'],[/\b(commerces?|magasins?|local|locaux|boutiques?|bureaux?|hotel)\b/,'commerce']]);
 f('ville',[[/(casa\w*.*marrakech|marrakech.*casa)/,'Casablanca ou Marrakech'],[/(marrakech|atlas)/,'Marrakech'],[/(casa|bouazza|bouskoura|berrechid|\bmer\b|plage|ocean)/,'Casablanca']]);if(cle==='ville'&&!o.ville&&/(deux|importe|partout|egal)/.test(s))o.ville='Casablanca ou Marrakech';
 f('usage',[[/(habiter|vivre|retraite|famille|residence principale)/,'Y habiter'],[/\b(louer|location|investi\w*|rentab\w*|revenus?|placement)\b/,'Investir'],[/(vacances|week.?end|secondaire|pied.a.terre)/,'Les vacances'],[/(travail|cabinet|activite|ouvrir)/,'Ouvrir un commerce']]);
 if(/€|\beuros?\b/.test(s)&&/\d/.test(s))o.budget=t.trim();else{const m=/(\d[\d\s.,]*)\s*(millions?|m(?![\w²])|k\b|mille|dh|mad|dirhams?)?/.exec(s.replace(/\d+\s*(m2|m²|metres?|mois|ans?|chambres?|pieces?)/g,''));if(m){let n=m[1].trim(),u=m[2]||'';n=/^m/.test(u)&&!/^ma|^mille/.test(u)||/^million/.test(u)?parseFloat(n.replace(/\s/g,'').replace(',','.'))*1e6:parseFloat(n.replace(/[\s.,]/g,''))*(/^k|mille$/.test(u)?1e3:1);if(n>=5e4)o.budget=n<3e5?Q[3][2][0][0]:n<=7e5?Q[3][2][1][0]:n<=15e5?Q[3][2][2][0]:Q[3][2][3][0]}}
 if(!Object.keys(o).length&&/(sais pas|aucune idee)/.test(s)){if(cle==='budget')o.budget=Q[3][2][4][0];if(cle==='ville')o.ville='Casablanca ou Marrakech'}
 if(r.projet){delete o.type;delete o.ville}return o};

const bulle=t=>E('p','moi',sur(t)),lui=t=>E('p','lui',t);
/* Ce que l'on répond après chaque réponse */
const suite=cle=>{const t=D.projets.filter(p=>p.types.includes(r.type)),n=t.length;
 if(cle==='type')return[lui(`Nous avons des ${{appartement:'appartements',villa:'villas',terrain:'terrains',commerce:'commerces'}[r.type]} dans ${['','un','deux','trois','quatre','cinq','six','sept','huit','neuf'][n]} projet${n>1?'s':''}.`)];
 if(cle==='ville'&&!r.projet){const v=D.projets.filter(p=>/ ou /.test(r.ville)||region(p.ville)===r.ville),k=v.filter(p=>p.types.includes(r.type)).length,deux=/ ou /.test(r.ville),c=E('div','vue2',`<div class="vi${deux?' d':''}">${(deux?['v-dar','v-mar']:[PORT[r.ville]]).map(i=>`<img src="${image(i)}" alt="">`).join('')}</div><dl><div><dd>${v.length}</dd><dt>projets ${deux?'en tout':r.ville==='Marrakech'?'à Marrakech':'autour de Casablanca'}</dt></div>${r.type?`<div><dd>${k}</dd><dt>avec ${NOM[r.type]}</dt></div>`:''}</dl>`);return[c]}
 if(cle==='budget')return[lui(/^Je ne/.test(r.budget)?'Pas de souci, un conseiller vous donnera les prix.':'C’est noté. Un conseiller vous donnera les prix exacts.')];
 return[]};
const passe=k=>{fil.replaceChildren(lui(r.projet?`Bonjour. Vous regardez <b>${r.projet}</b>. Deux questions, et un conseiller vous répond.`:'Bonjour. Quatre questions, et je vous montre ce qui est disponible pour vous.'));
 for(let i=0;i<Q.length;i++){const q=Q[i];if(i!==pas&&dit[q[0]]!=null)fil.append(E('p','dem',q[1]),bulle(dit[q[0]]),...suite(q[0]))}};
const profil=()=>{const l=M.querySelector('.li2');l.replaceChildren(...Q.map(([c,,ch],i)=>{const v=r[c],t=v&&((ch.find(x=>(x[1]||x[0])===v)||[v])[0]),b=E('button',v?'':'vide',`${D.ic[PROFIL[c][1]]}<span><small>${PROFIL[c][0]}</small>${t?sur(c==='ville'&&r.projet?r.lieu:t):'<i></i>'}</span>`);b.type='button';b.disabled=!v||!!r.projet&&i>0&&i<3;if(!b.disabled){b.title='Modifier';b.onclick=()=>{pas=i;pose(0)}}return b}));
 const n=Q.filter(q=>r[q[0]]).length;M.querySelector('.jauge').style.transform=`scaleX(${(n+.35)/(Q.length+1)})`;M.querySelector('.rezo').hidden=!Q.some(q=>dit[q[0]]!=null)};
const bas=e=>{const t=e&&(e.matches('.res')||e.offsetHeight>fil.clientHeight-40)?e.offsetTop-20:fil.scrollHeight;fil.scrollTo({top:t,behavior:calme?'auto':'smooth'})};
const boite=(h,c='')=>{const b=E('section','qc '+c,`<span class="avt">${D.nuage}</span>`+h);return b};

/* La carte de la question en cours */
const carte=()=>{const[cle,titre,choix,ex]=Q[pas],d0=0,b=boite(`<div class="qt"><h2 tabindex="-1">${titre}</h2><button type="button" class="pv" aria-label="Question précédente"${pas>d0?'':' disabled'}>${AV}</button><button type="button" class="sv2" aria-label="Question suivante"${r[cle]?'':' disabled'}>${AP}</button></div><ol></ol><form class="ecr"><span>${CRAY}</span><input name="q" autocomplete="off" maxlength="300" aria-label="Écrire une autre réponse" placeholder="ex. ${ex}"><button aria-label="Envoyer">${ENVOI}</button></form>`);
 choix.forEach(([t,v=t,p],i)=>{const li=E('li'),x=E('button',r[cle]===v?'on':'',`<kbd>${i+1}</kbd><span>${t}${p?`<small>${p}</small>`:''}</span>`);x.type='button';x.onclick=()=>repond({[cle]:v},t);li.append(x);b.querySelector('ol').append(li)});
 b.querySelector('.pv').onclick=()=>{pas=r.projet?0:pas-1;pose(0)};b.querySelector('.sv2').onclick=()=>{pas=r.projet&&!pas?3:pas+1;pose(0)};
 b.querySelector('.ecr').onsubmit=e=>{e.preventDefault();e.stopPropagation();ecrit(e.target.q)};return b};

const resultats=()=>{const{ok,l}=convient(),out=[];if(!r.projet){const t=['','Un projet disponible pour vous','Deux projets disponibles pour vous','Trois projets disponibles pour vous'][l.length];
 out.push(E('section','res',`<h2 tabindex="-1">${ok?t:'Le plus proche de votre demande'}</h2><p class="sst">${ok?pourquoi():'Nous n’avons pas ce bien dans cette ville aujourd’hui.'}</p><div class="pjs n${l.length}">${l.map(p=>`<article><div class="im"><img src="${image(p.img)}" alt=""></div><div class="bx"><h3>${p.nom}</h3><p>${p.phrase}</p><dl><div><dt>Ville</dt><dd>${p.ville}</dd></div><div><dt>Surface</dt><dd>${p.cle}</dd></div><div><dt>Prix</dt><dd>${p.prix||'Sur demande'}</dd></div></dl><a href="${lien('nos-projets/'+p.slug+'/')}">Voir le projet${FL}</a></div></article>`).join('')}</div>`))}
 const b=boite(`<div class="qt"><h2 tabindex="-1">${r.projet?'Où vous répondre ?':'Où vous envoyer les prix et les plans ?'}</h2><button type="button" class="pv" aria-label="Question précédente">${AV}</button></div><form class="coo" novalidate><label>Votre nom<input name="nom" autocomplete="name" maxlength="80" required></label><label>Votre téléphone<input name="tel" type="tel" inputmode="tel" autocomplete="tel" maxlength="24" required></label><p class="err" role="alert"></p><div class="ac2"><button class="btn">Envoyer sur WhatsApp${FL}</button>${D.crm?'<button class="btn bl" value="rappel">Être rappelé</button>':''}</div></form>`,'ct');
 b.querySelector('.pv').onclick=()=>{pas=Q.length-1;pose(0)};
 const f=b.querySelector('form'),err=b.querySelector('.err');f.elements.nom.value=r.nom||'';f.elements.tel.value=r.tel||'';f.oninput=e=>{e.target.removeAttribute('aria-invalid');err.textContent=''};
 f.onsubmit=async e=>{e.preventDefault();e.stopPropagation();const rap=e.submitter?.value==='rappel',nom=f.elements.nom.value.trim(),tel=f.elements.tel.value.trim();r.nom=nom;r.tel=tel;const rate=!nom?['nom','Écrivez votre nom.']:tel.replace(/\D/g,'').length<9?['tel','Ce numéro est trop court.']:0;[...f.querySelectorAll('input')].forEach(x=>x.toggleAttribute('aria-invalid',!!rate&&x.name===rate[0]));err.textContent=rate?rate[1]:'';if(rate)return f.elements[rate[0]].focus();
  const m=message(nom,tel,l),u=`https://wa.me/${D.wa}?text=${encodeURIComponent(m)}`;const cr=lysCrm({...r,notes,projets:l.map(p=>p.nom),souhait,message:m,canal:rap?'rappel':'whatsapp'});if(rap){e.submitter.disabled=true;const bon=await cr;e.submitter.disabled=false;if(!bon){err.textContent='L’envoi n’est pas passé. Écrivez-nous sur WhatsApp, votre message est prêt.';return}}else{const w=E('a');w.href=u;w.target='_blank';w.rel='noopener';w.click()}
  const z=boite(`<div class="qt"><h2 tabindex="-1">${rap?'C’est envoyé':'Plus qu’à envoyer'}</h2></div><p class="sst">${rap?'Un conseiller vous rappelle au '+sur(tel)+'.':'Votre message est écrit dans WhatsApp. Appuyez sur Envoyer, un conseiller vous répond.'}</p><div class="ac2"><a class="btn" href="${u}" target="_blank" rel="noopener">${rap?'Écrire aussi sur WhatsApp':'Rouvrir WhatsApp'}</a><a class="btn bl" href="tel:+212522951213">Appeler le 05 22 95 12 13</a></div>`,'ct arr');b.replaceWith(bulle(`${nom}, ${tel}`),z);M.querySelector('.jauge').style.transform='none';bas();z.querySelector('h2').focus({preventScroll:true})};
 out.push(b);return out};

/* sens 1 : on avance, il « écrit » un instant ; 0 : on se replace sans attendre */
const pose=(sens,mot)=>{const n=++tour,q=pas?Q[pas-1][0]:null;profil();libre.hidden=pas>=Q.length;
 const met=()=>{if(n!==tour)return;passe(pas);if(mot)fil.append(bulle(mot),lui('C’est noté, un conseiller vous répondra là-dessus.'));const l=pas<Q.length?[carte()]:resultats();if(sens){const c=[...fil.children];let i=c.length;while(i&&!c[i-1].matches('.moi'))i--;c.slice(i).forEach(x=>x.classList.add('arr'));l.forEach(x=>x.classList.add('arr'))}fil.append(...l);bas(l[0]);if(sens!==null)l[0].querySelector('h2').focus({preventScroll:true})};
 if(!sens||calme)return met();
 const c=fil.querySelector('.qc');if(c)c.remove();passe(pas);let last=fil.lastElementChild;while(last&&!last.matches('.moi,.lui:first-child')){last.remove();last=fil.lastElementChild}if(mot)fil.append(bulle(mot));else last?.classList.add('arr');const p=E('p','lui pts','<i></i><i></i><i></i>');fil.append(p);bas();setTimeout(met,620)};
const repond=(o,texte)=>{if(o.usage&&!r.projet){if(o.usage==='Ouvrir un commerce'){if(!o.type&&!r.type){r.type='commerce';r.auto=1}}else if(r.auto){delete r.type;delete r.auto}}const k=Object.keys(o),c=Q[Math.min(pas,Q.length-1)][0];k.forEach(x=>{if(x!==c)delete dit[x];r[x]=o[x]});if(k.includes(c))dit[c]=texte;else{const p=k.sort((a,b)=>Q.findIndex(q=>q[0]===a)-Q.findIndex(q=>q[0]===b))[0];dit[p]=texte}
 const s=Q.findIndex(q=>!r[q[0]]);pas=s<0?Q.length:s;pose(1)};
const ecrit=i=>{const t=i.value.trim();if(!t)return i.focus();i.value='';const o=comprend(t,Q[pas][0]);if(Object.keys(o).length)repond(o,t);else{notes.push(t);pose(1,t)}};
libre.onsubmit=e=>{e.preventDefault();e.stopPropagation();ecrit(libre.q)};

const zero=p=>{const g={nom:r.nom,tel:r.tel};dit={};notes=[];r=p?{...g,projet:p.nom,type:p.types[0],ville:region(p.ville),lieu:p.ville,photo:p.img}:g;pas=0};
const ouvre=(p,s)=>{souhait=s||'';if(p||r.projet||!Object.keys(dit).length)zero(p);pose(0);if(!M.open){avant=document.activeElement;M.showModal();document.documentElement.classList.add('fige');bas();M.querySelector('.qc h2').focus({preventScroll:true})}};
const clore=()=>{if(!M.open||M.classList.contains('sort'))return;const fin=()=>{M.classList.remove('sort');M.close();document.documentElement.classList.remove('fige');avant?.focus?.({preventScroll:true})};if(calme)return fin();M.classList.add('sort');setTimeout(fin,240)};
M.querySelector('.rezo').onclick=()=>{const p=D.projets.find(p=>p.nom===r.projet);zero(p);pose(0)};M.querySelector('.fx2').onclick=clore;lance.onclick=()=>ouvre();
M.addEventListener('keydown',e=>{if(e.target.matches('input')||e.ctrlKey||e.metaKey||e.altKey||!/^[1-9]$/.test(e.key))return;fil.querySelectorAll('.qc ol button')[e.key-1]?.click()});
/* Les photos des réponses arrivent avant le clic */
let pret=0;const prepare=()=>{if(pret++)return;Object.values(PORT).forEach(i=>new Image().src=image(i))};addEventListener('pointerover',e=>{if(e.target.closest?.('[data-assistant],.lance,a[href$="trouver-mon-projet/"]'))prepare()},{passive:true});
M.addEventListener('cancel',e=>{e.preventDefault();clore()});M.addEventListener('click',e=>{if(e.target===M)clore();else if(e.target.closest('.pjs a'))document.documentElement.classList.remove('fige'),M.close()});
document.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;const b=e.target.closest('[data-assistant],a[href$="trouver-mon-projet/"]');if(!b)return;e.preventDefault();e.stopPropagation();ouvre(D.projets.find(p=>p.nom===b.dataset.projet),b.dataset.souhait)},true);
/* Adresse directe /trouver-mon-projet/ : la fenêtre s'ouvre toute seule */
const direct=()=>{if([...document.querySelectorAll('[data-chat]')].some(e=>!e.closest('[hidden]')))ouvre()};
addEventListener('hashchange',()=>setTimeout(direct,40));setTimeout(direct,0);
/* Les yeux de la mascotte suivent le curseur */
if(!calme&&matchMedia('(hover:hover)').matches){let f=0;addEventListener('pointermove',e=>{if(f)return;f=requestAnimationFrame(()=>{f=0;document.querySelectorAll('.nua').forEach(n=>{const r=n.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;const x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,d=Math.hypot(x,y)||1,k=Math.min(1,d/160);n.querySelector('.yeux').style.transform=`translate(${x/d*9*k}px,${y/d*7*k}px)`})})},{passive:true})}
}

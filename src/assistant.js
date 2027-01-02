// « Trouver mon projet » : une conversation dans un grand pop-up, puis WhatsApp.
{
const D=__DONNEES__;
__COMPREND__
const lire=Comprend(D.projets);
const racine=document.currentScript?.dataset.r||'./',IMG=document.currentScript?.dataset.i||racine+'img/',calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lien=u=>window.lysGo?'#/'+u:racine+u,image=n=>window.lysSrc?lysSrc(n):IMG+n+'.webp',TT=window.lysT;
const E=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=TT.html(h);return e};
const tr=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`,FL=tr('M5 12h14M13 6l6 6-6 6'),X=tr('M6 6l12 12M18 6L6 18'),RET=tr('M19 12H5M11 6l-6 6 6 6');
window.lysCrm=d=>D.crm?fetch(D.crm,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({...d,page:location.pathname,date:new Date().toISOString()})}).then(x=>x.ok,()=>false):Promise.resolve(false);

/* Les questions, dans l'ordre : texte affiché, valeur, précision */
const Q=[
 ['usage','Quel est votre objectif ?',[['Y habiter','Y habiter','Ma résidence principale'],['Investir','Investir','Acheter pour louer'],['Les vacances','Les vacances','Un pied-à-terre au Maroc'],['Ouvrir un commerce','Ouvrir un commerce','Magasin, bureau ou hôtel']],'une villa à Marrakech pour louer'],
 ['type','Quel bien vous intéresse ?',[['Un appartement','appartement','Du studio au trois chambres'],['Une villa','villa','Déjà construite, avec jardin'],['Un terrain','terrain','Pour bâtir à votre goût'],['Un commerce','commerce','En pied d’immeuble ou à bâtir']],'un studio près de la mer'],
 ['ville','Dans quelle ville ?',[['Casablanca et autour','Casablanca','Dar Bouazza, Bouskoura, Berrechid'],['Marrakech','Marrakech','Entre les golfs et l’Atlas'],['Les deux me vont','Casablanca ou Marrakech','Montrez-moi tout']],'à Dar Bouazza, côté plage'],
 ['budget','Quel est votre budget ?',[['Moins de 300 000 DH'],['300 000 à 700 000 DH'],['700 000 à 1,5 million'],['Plus de 1,5 million']],'autour de 900 000 DH']];
const NOM={appartement:'un appartement',villa:'une villa',terrain:'un terrain',commerce:'un commerce',tous:'un bien'};
/* « Passer » : la valeur gardée, ce que dit le visiteur */
const PASSE={usage:['Pas encore décidé','Je ne sais pas encore'],type:['tous','Montrez-moi tout'],ville:['Casablanca ou Marrakech','Les deux me vont'],budget:['Je ne sais pas encore','Je ne sais pas encore']};
const PROFIL={usage:['Objectif','maison'],type:['Bien','immeuble'],ville:['Ville','li'],budget:['Budget','piece']};
const PORT={appartement:'r-appartement',villa:'r-villa',terrain:'r-terrain',commerce:'r-commerce',Casablanca:'ville-dar',Marrakech:'ville-mar'};
/* La photo de gauche suit la réponse */
const PHO={'Y habiter':'r-habiter',Investir:'r-appartement','Les vacances':'r-vacances','Ouvrir un commerce':'ville-ber',appartement:'oceanid-carte',villa:'r-villa',terrain:'akenza',commerce:'r-commerce',Casablanca:'ville-dar',Marrakech:'ville-mar','Casablanca ou Marrakech':'ville-bou'};
const ENVOI='<i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5.500M5.800 11.500L12 5.200l6.200 6.300"/></svg></i>',CRAY=tr('M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19z'),AV=tr('M14.500 6l-6 6 6 6'),AP=tr('M9.500 6l6 6-6 6'),RE=tr('M4 12a8 8 0 1 0 2.600-5.900M4 4v4.500h4.500'),TEL=tr('M7 4h3l1.500 4-2 1.500a11 11 0 0 0 5 5l1.500-2 4 1.500v3a2 2 0 0 1-2 2A16 16 0 0 1 5 6a2 2 0 0 1 2-2z');
/* Une icône par réponse ; le budget est une jauge */
const jg=n=>'<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+[0,1,2,3].map(i=>`<path d="M${5+i*4.700} 19v-${4+i*3.500}"${i<n?'':' opacity=".25"'}/>`).join('')+'</svg>';
const IC={'Y habiter':tr('M3.500 11.500L12 4l8.500 7.500M6 9.500V20h12V9.500M10 20v-5.500h4V20'),Investir:tr('M4 4.500V19.500h16M7.500 15l4-4.500 3 2.500 5-6M15.500 7h4v4'),'Les vacances':tr('M8.500 13a3.700 3.700 0 1 1 7 0M12 3v1.700M5.300 6l1.300 1.200M18.700 6l-1.300 1.200M3 12h1.800M19.200 12H21M3 16.500c1.500-1.200 3-1.200 4.500 0s3 1.200 4.500 0 3-1.200 4.500 0 3 1.200 4.500 0M6 20.500c1.500-1.200 3-1.200 4.500 0s3 1.200 4.500 0'),'Ouvrir un commerce':tr('M5 11.500V20h14v-8.500M4 9l1.500-5h13L20 9a2.700 2.700 0 0 1-5.300 0 2.700 2.700 0 0 1-5.400 0A2.700 2.700 0 0 1 4 9zM9.500 20v-5h5v5'),
appartement:tr('M6 20V4h12v16M3.500 20h17M9.500 8h1.200M13.300 8h1.200M9.500 12h1.200M13.300 12h1.200M10.500 20v-4h3v4'),villa:tr('M2.500 12L8.500 6.500 14.500 12M4.500 10.500V19h16v-7.500h-6.500M8.500 19v-4M17 15h.5M2.500 19h19'),terrain:tr('M12 14.500S8.500 11 8.500 7.700a3.500 3.500 0 0 1 7 0c0 3.300-3.500 6.800-3.500 6.800zM8.300 12.800L3 15.500l9 4.500 9-4.500-5.300-2.700'),commerce:tr('M5 11.500V20h14v-8.500M4 9l1.500-5h13L20 9a2.700 2.700 0 0 1-5.300 0 2.700 2.700 0 0 1-5.400 0A2.700 2.700 0 0 1 4 9zM9.500 20v-5h5v5'),
Casablanca:tr('M3 9c1.500-1.300 3-1.300 4.500 0s3 1.300 4.500 0 3-1.300 4.500 0 3 1.300 4.500 0M3 13.500c1.500-1.300 3-1.300 4.500 0s3 1.300 4.500 0 3-1.300 4.500 0 3 1.300 4.500 0M3 18c1.500-1.300 3-1.300 4.500 0s3 1.300 4.500 0 3-1.300 4.500 0 3 1.300 4.500 0'),Marrakech:tr('M2.500 19L9 7.500l4 7 2.200-3.500L21.500 19zM7 11l2 1.500 2-1.500M17.500 7.500a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400z'),'Casablanca ou Marrakech':tr('M9 4.500L3.500 7v12.500L9 17l6 2.500 5.500-2.500V4.500L15 7zM9 4.500V17M15 7v12.500'),
'Moins de 300 000 DH':jg(1),'300 000 à 700 000 DH':jg(2),'700 000 à 1,5 million':jg(3),'Plus de 1,5 million':jg(4)};
const sur=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let r={},dit={},notes=[],quest=[],pas=0,souhait='',avant=null,tour=0;

const M=E('dialog','trouve',`<div class="ver"><div class="vtr" aria-hidden="true"></div><div class="enl"><i class="vert"></i><span class="lng">Nos conseillers sont disponibles 24h/24, 7j/7</span><span class="crt">Conseillers disponibles 24h/24</span><a href="https://wa.me/${D.wa}" target="_blank" rel="noopener">Leur écrire</a></div><header><img src="${image('logo-marine')}" alt="Lys Immobilier"><i class="jauge" aria-hidden="true"></i><a class="ron" href="tel:+212522951213" aria-label="Appeler le 05 22 95 12 13">${TEL}</a><button type="button" class="ron fx2" aria-label="Fermer">${X}</button></header>
<div class="cadre2"><div class="cv"><div class="fil2" role="log" aria-live="polite"></div><div class="dock"></div><form class="saisie2" hidden><input name="q" autocomplete="off" maxlength="300" aria-label="Votre réponse en quelques mots" placeholder="Répondez ou posez une question"><button aria-label="Envoyer">${ENVOI}</button></form></div>
<aside class="prf"><p class="mp">Mon profil</p><div class="li2"></div><button type="button" class="rezo">${RE}Recommencer</button></aside></div></div>`);
document.body.append(M);
const fil=M.querySelector('.fil2'),libre=M.querySelector('.saisie2'),dock=M.querySelector('.dock');
const lance=E('button','lance',D.nuage);lance.type='button';lance.setAttribute('aria-label',TT('Trouver mon projet, quelques questions',1));document.body.append(lance);

const vtr=M.querySelector('.vtr');let vtu='';const montre=n=>{if(!n||n===vtu)return;vtu=n;const i=new Image();i.alt='';i.src=image(n);const met=()=>{if(vtu!==n)return;vtr.append(i);if(!calme&&vtr.children.length>1){i.className='vn';i.offsetWidth}i.classList.add('la');setTimeout(()=>{while(vtr.firstChild!==i&&vtr.contains(i))vtr.firstChild.remove()},650)};i.decode().then(met,()=>{if(vtu===n)vtu=''})};
const fond=()=>montre(r.projet&&r.photo||(pas<1?'r-habiter':pas<2?PHO[r.usage]:PHO[r.ville]&&pas>2?PHO[r.ville]:PHO[r.type]||PHO[r.usage]));
const region=v=>v==='Marrakech'?v:'Casablanca';
const convient=()=>{const l=D.projets.map(p=>{let n=0;if(r.type==='tous'||p.types.includes(r.type))n+=20;if(!r.ville||/ ou /.test(r.ville)||r.ville===region(p.ville))n+=10;if(/^Moins/.test(r.budget)&&p.slug==='abraj-al-mouhit')n+=6;if(r.projet===p.nom)n+=50;if(r.vise===p.nom)n+=5;if(r.pres&&p.ville===r.pres)n+=4;return[n,p]}).sort((a,b)=>b[0]-a[0]);const b=l.filter(x=>x[0]>=30);return{ok:!!b.length,l:(r.projet?l.slice(0,1):b.length?b:l.filter(x=>x[0]>=20)).slice(0,3).map(x=>x[1])}};
const message=(nom,tel,l)=>[`Bonjour, je suis ${nom}.`,'Mon numéro : '+tel,r.projet?'Projet : '+r.projet:r.type&&'Je cherche '+NOM[r.type],!r.projet&&r.ville&&'Région : '+r.ville+(r.pres?', plutôt '+r.pres:''),!r.projet&&r.vise&&'Projet qui m’intéresse : '+r.vise,r.usage&&'Objectif : '+r.usage.toLowerCase(),r.budget&&'Budget : '+r.budget.replace(/^./,c=>c.toLowerCase()),!r.projet&&l.length&&'Projets proposés : '+l.map(p=>p.nom).join(', '),notes.length&&'Précisions : '+notes.join(' / '),souhait&&'Je souhaite '+souhait+'.'].filter(Boolean).map(x=>TT(x,1)).join('\n');
const pourquoi=()=>`${r.type==='tous'?'Tous types de biens':NOM[r.type][0].toUpperCase()+NOM[r.type].slice(1)}, ${r.ville==='Marrakech'?'à Marrakech':r.ville==='Casablanca'?'près de Casablanca':'à Casablanca ou Marrakech'}.`;

/* Une réponse ou une question écrite à la main : voir comprend.js */
const bulle=t=>E('p','moi',sur(t)),lui=(t,q)=>{const p=E('p','lui',t);p.querySelectorAll('[data-wa]').forEach(a=>a.href=`https://wa.me/${D.wa}?text=${encodeURIComponent(TT('Bonjour, '+(q?'j’ai une question : '+q:'je souhaite parler à un conseiller.'),1))}`);return p};
/* Questions du client et réponses données, à leur place dans la conversation */
const echange=i=>quest.filter(x=>x.i===i).flatMap(x=>[bulle(x.t),lui(x.h,x.t)]);
/* Ce que l'on répond après chaque réponse */
const suite=cle=>{const t=D.projets.filter(p=>p.types.includes(r.type)),n=t.length;
 if(cle==='type')return[lui(r.type==='tous'?'D’accord, je regarde tous nos biens.':`Nous avons des ${{appartement:'appartements',villa:'villas',terrain:'terrains',commerce:'commerces'}[r.type]} dans ${['','un','deux','trois','quatre','cinq','six','sept','huit','neuf'][n]} projet${n>1?'s':''}.`)];
 if(cle==='ville'&&!r.projet){const v=D.projets.filter(p=>/ ou /.test(r.ville)||region(p.ville)===r.ville),k=v.filter(p=>p.types.includes(r.type)).length,deux=/ ou /.test(r.ville),c=E('div','vue2',`<div class="vi${deux?' d':''}">${(deux?['ville-dar','ville-mar']:[PORT[r.ville]]).map(i=>`<img src="${image(i)}" alt="">`).join('')}</div><dl><div><dd>${v.length}</dd><dt>projets ${deux?'en tout':r.ville==='Marrakech'?'à Marrakech':'autour de Casablanca'}</dt></div>${r.type&&r.type!=='tous'?`<div><dd>${k}</dd><dt>avec ${NOM[r.type]}</dt></div>`:''}</dl>`);return[c]}
 if(cle==='budget')return[lui(/^Je ne/.test(r.budget)?'Pas de souci, un conseiller vous donnera les prix.':`Budget noté : ${r.budget.replace(/^./,c=>c.toLowerCase())}${/DH|€/.test(r.budget)?'':' DH'}. Un conseiller vous donnera les prix exacts.`)];
 return[]};
const passe=k=>{fil.replaceChildren(lui(r.projet?`Bonjour. Vous regardez <b>${r.projet}</b>. Deux questions, et un conseiller vous répond.`:'Bonjour. Quatre questions, et je vous montre ce qui est disponible pour vous.'));
 for(let i=0;i<Q.length;i++){if(i===pas)continue;const q=Q[i];fil.append(...echange(i));if(dit[q[0]]!=null)fil.append(E('p','dem',q[1]),bulle(dit[q[0]]),...suite(q[0]))}if(pas<Q.length)fil.append(...echange(pas))};
const profil=()=>{const l=M.querySelector('.li2');l.replaceChildren(...Q.map(([c,,ch],i)=>{const v=r[c],t=v&&((ch.find(x=>(x[1]||x[0])===v)||[v==='tous'?'Tous les biens':v])[0]),b=E('button',v?'':'vide',`${D.ic[PROFIL[c][1]]}<span><small>${PROFIL[c][0]}</small>${t?sur(c==='ville'&&r.projet?r.lieu:t):'<i></i>'}</span>`);b.type='button';b.disabled=!v||!!r.projet&&i>0&&i<3;if(!b.disabled){b.title=TT('Modifier',1);b.onclick=()=>{pas=i;pose(0)}}return b}));
 const n=Q.filter(q=>r[q[0]]).length;M.querySelector('.jauge').style.transform=`scaleX(${(n+.35)/(Q.length+1)})`;M.querySelector('.rezo').hidden=!Q.some(q=>r[q[0]])&&!quest.length};
const bas=e=>{const t=e&&(e.matches('.res')||e.offsetHeight>fil.clientHeight-40)?e.offsetTop-20:fil.scrollHeight;fil.scrollTo({top:t,behavior:calme?'auto':'smooth'})};
const boite=(h,c='')=>{const b=E('section','qc '+c,`<span class="avt">${D.nuage}</span>`+h);return b};

/* La carte de la question, posée en bas : flèches du clavier, chiffres, texte libre ou « Passer » */
const carte=()=>{const[cle,titre,choix]=Q[pas],etroit=matchMedia('(max-width:700px)').matches,b=E('section','qz',`<div class="qe"><h2 tabindex="-1">${titre}</h2><nav aria-label="Questions"><button type="button" class="pv" aria-label="Question précédente"${pas?'':' disabled'}>${AV}</button><span>${r.projet?pas?2:1:pas+1} sur ${r.projet?2:Q.length}</span><button type="button" class="sv2" aria-label="Question suivante"${r[cle]?'':' disabled'}>${AP}</button></nav></div><ol><i class="sel" aria-hidden="true"></i></ol><form class="qa"><span class="ti">${CRAY}</span><input name="q" autocomplete="off" maxlength="300" aria-label="Écrire une autre réponse ou une question" placeholder="${etroit?'Écrire autre chose':'Autre réponse, ou une question'}"><button type="button" class="ps">Passer</button><button class="ev" aria-label="Envoyer">${ENVOI}</button></form>`),ol=b.querySelector('ol'),sel=b.querySelector('.sel');
 const vise=x=>{ol.querySelector('.vu')?.classList.remove('vu');x.classList.add('vu');const li=x.parentNode;sel.style.transform=`translateY(${li.offsetTop}px)`;sel.style.height=li.offsetHeight+'px'};
 choix.forEach(([t,v=t,p])=>{const li=E('li'),x=E('button',r[cle]===v?'on':'',`<span class="ti">${IC[v]}</span><span class="tx">${t}${p?`<small>${p}</small>`:''}</span>${FL}`);x.type='button';x.onpointerenter=e=>{if(e.pointerType==='mouse'){vise(x);montre(PHO[v])}};x.onfocus=()=>{vise(x);if(x.matches(':focus-visible'))montre(PHO[v])};x.onclick=()=>{vise(x);b.classList.add('pris');repond({[cle]:v},t)};li.append(x);ol.append(li)});
 b.cale=()=>vise(ol.querySelector('.vu,.on')||ol.querySelector('button'));ol.onpointerleave=fond;
 b.querySelector('.pv').onclick=()=>{pas=r.projet?0:pas-1;pose(0)};b.querySelector('.sv2').onclick=()=>{pas=r.projet&&!pas?3:pas+1;pose(0)};
 b.querySelector('.ps').onclick=()=>repond({[cle]:PASSE[cle][0]},PASSE[cle][1]);
 b.querySelector('.qa').onsubmit=e=>{e.preventDefault();e.stopPropagation();ecrit(e.target.q)};return b};
/* Le cadre reste en place, seul son contenu change ; sa hauteur suit en douceur */
const depose=c=>{const h=dock.offsetHeight;dock.replaceChildren(...c?[c]:[]);libre.hidden=!!c;if(!c)return;c.cale();const n=dock.offsetHeight;if(!calme&&M.open&&h&&Math.abs(h-n)>1){const a=dock.animate([{height:h+'px'},{height:n+'px'}],{duration:360,easing:'cubic-bezier(.22,.8,.24,1)'});a.onfinish=()=>bas()}};

const resultats=()=>{const{ok,l}=convient(),out=[];if(!r.projet){const t=['','Un projet disponible pour vous','Deux projets disponibles pour vous','Trois projets disponibles pour vous'][l.length];
 out.push(E('section','res',`<h2 tabindex="-1">${ok?t:'Le plus proche de votre demande'}</h2><p class="sst">${ok?pourquoi():'Nous n’avons pas ce bien dans cette ville aujourd’hui.'}</p><div class="pjs n${l.length}">${l.map(p=>`<article><div class="im"><img src="${image(p.img)}" alt=""></div><div class="bx"><h3>${p.nom}</h3><p>${p.phrase}</p><dl><div><dt>Ville</dt><dd>${p.ville}</dd></div><div><dt>Surface</dt><dd>${p.cle}</dd></div><div><dt>Prix</dt><dd>${p.prix||'Sur demande'}</dd></div></dl></div></article>`).join('')}</div>`))}
 const b=boite(`<div class="qt"><h2 tabindex="-1">${r.projet?'Où vous répondre ?':'Où vous envoyer les prix et les plans ?'}</h2><button type="button" class="pv" aria-label="Question précédente">${AV}</button></div><form class="coo" novalidate><label>Votre nom<input name="nom" autocomplete="name" maxlength="80" required></label><label>Votre téléphone<input name="tel" type="tel" inputmode="tel" autocomplete="tel" maxlength="24" required></label><p class="err" role="alert"></p><div class="ac2"><button class="btn">Envoyer sur WhatsApp${FL}</button>${D.crm?'<button class="btn bl" value="rappel">Être rappelé</button>':''}</div></form>`,'ct');
 b.querySelector('.pv').onclick=()=>{pas=Q.length-1;pose(0)};
 const f=b.querySelector('form'),err=b.querySelector('.err');f.elements.nom.value=r.nom||'';f.elements.tel.value=r.tel||'';f.oninput=e=>{r[e.target.name]=e.target.value;e.target.removeAttribute('aria-invalid');err.textContent=''};
 f.onsubmit=async e=>{e.preventDefault();e.stopPropagation();const rap=e.submitter?.value==='rappel',nom=f.elements.nom.value.trim(),tel=f.elements.tel.value.trim();r.nom=nom;r.tel=tel;const rate=!nom?['nom','Écrivez votre nom.']:tel.replace(/\D/g,'').length<9?['tel','Ce numéro est trop court.']:0;[...f.querySelectorAll('input')].forEach(x=>x.toggleAttribute('aria-invalid',!!rate&&x.name===rate[0]));err.textContent=rate?TT(rate[1]):'';if(rate)return f.elements[rate[0]].focus();
  const m=message(nom,tel,l),u=`https://wa.me/${D.wa}?text=${encodeURIComponent(m)}`;const cr=lysCrm({...r,notes,projets:l.map(p=>p.nom),souhait,message:m,canal:rap?'rappel':'whatsapp'});if(rap){e.submitter.disabled=true;const bon=await cr;e.submitter.disabled=false;if(!bon){err.textContent=TT('L’envoi n’est pas passé. Écrivez-nous sur WhatsApp, votre message est prêt.');return}}else{const w=E('a');w.href=u;w.target='_blank';w.rel='noopener';w.click()}
  const z=boite(`<div class="qt"><h2 tabindex="-1">${rap?'C’est envoyé':'Plus qu’à envoyer'}</h2></div><p class="sst">${rap?'Un conseiller vous rappelle au '+sur(tel)+'.':'Votre message est écrit dans WhatsApp. Appuyez sur Envoyer, un conseiller vous répond.'}</p><div class="ac2"><a class="btn" href="${u}" target="_blank" rel="noopener">${rap?'Écrire aussi sur WhatsApp':'Rouvrir WhatsApp'}</a><a class="btn bl" href="tel:+212522951213">Appeler le 05 22 95 12 13</a></div>`,'ct arr');b.replaceWith(bulle(`${nom}, ${tel}`),z);M.querySelector('.jauge').style.transform='none';bas();z.querySelector('h2').focus({preventScroll:true})};
 out.push(...echange(Q.length),b);return out};

/* sens 1 : on avance, il « écrit » un instant ; 0 : on se replace sans attendre */
const pose=sens=>{const n=++tour,q=pas?Q[pas-1][0]:null;profil();fond();libre.q.placeholder=TT(pas<Q.length?'Répondez ou posez une question':'Une question ?',1);
 const met=()=>{if(n!==tour)return;passe(pas);const l=pas<Q.length?[carte()]:resultats(),qz=pas<Q.length;if(sens){const c=[...fil.children];let i=c.length;while(i&&!c[i-1].matches('.moi'))i--;c.slice(i).forEach(x=>x.classList.add('arr'));l.forEach(x=>x.classList.add('arr'))}if(!qz)fil.append(...l);depose(qz&&l[0]);bas(qz?0:l[0]);if(l[0].matches('.res'))setTimeout(()=>{if(n===tour)bas(l[0])},540);if(sens!==null)l[0].querySelector('h2').focus({preventScroll:true})};
 const c=M.querySelector('.qz,.qc');
 if(calme||sens===null||!M.open||!c)return met();
 c.inert=true;c.classList.add('part');
 if(!sens)return setTimeout(()=>{if(n!==tour)return;met();M.querySelector('.qz,.qc')?.classList.add('arr')},150);
 setTimeout(()=>{if(n!==tour)return;if(!c.matches('.qz'))c.remove();passe(pas);let last=fil.lastElementChild;while(last&&!last.matches('.moi,.lui:first-child')){last.remove();last=fil.lastElementChild}last?.classList.add('arr');const p=E('p','lui pts','<i></i><i></i><i></i>');fil.append(p);bas();setTimeout(met,480)},190)};
const repond=(o,texte,h)=>{if(o.usage&&!r.projet){if(o.usage==='Ouvrir un commerce'){if(!o.type&&!r.type){r.type='commerce';r.auto=1}}else if(r.auto){delete r.type;delete r.auto}}const k=Object.keys(o),c=Q[Math.min(pas,Q.length-1)][0];k.forEach(x=>{if(x!==c)delete dit[x];r[x]=o[x]});if(h){k.forEach(x=>delete dit[x]);quest.push({i:pas,t:texte,h})}else dit[k.includes(c)?c:k.sort((a,b)=>Q.findIndex(q=>q[0]===a)-Q.findIndex(q=>q[0]===b))[0]]=texte;
 const s=Q.findIndex(q=>!r[q[0]]);pas=s<0?Q.length:s;pose(1)};
const ecrit=i=>{const t=i.value.trim();if(!t)return i.focus();i.value='';const fini=pas>=Q.length,cle=Q[Math.min(pas,Q.length-1)][0],x=lire(t,cle,r),o=x.o;
 if(r.projet){delete o.type;delete o.ville}
 if(x.s.length)for(const k in o)if(r[k]&&(fini||k!==cle))delete o[k];
 if(x.tel)r.tel=x.tel;if(x.p&&!r.projet&&!r.vise){r.vise=x.p;const p=D.projets.find(p=>p.nom===x.p);r.ville=r.ville||o.ville||region(p.ville);if(p.types.length<2)r.type=r.type||o.type||p.types[0]}if(x.pres&&!r.projet)r.pres=x.pres;if(x.s.includes('visite')&&!souhait)souhait='visiter un projet';
 if((x.s.length?!/bonjour|merci/.test(x.s[0]):t.split(/\s+/).length>3)&&!notes.includes(t)&&notes.length<8)notes.push(t);
 if(Object.keys(o).length)return repond(o,t,x.h);
 quest.push({i:pas,t,h:x.h});if(!fini){const s=Q.findIndex((q,i)=>i>=pas&&!r[q[0]]);if(r[cle])pas=s<0?Q.length:s;return pose(1)}
 /* Après les résultats : la réponse arrive au-dessus du formulaire, rien d'autre ne bouge */
 const f=fil.querySelector('.qc.ct'),b=bulle(t),d=E('p','lui pts','<i></i><i></i><i></i>');b.classList.add('arr');f.before(b,d);const vers=()=>fil.scrollTo({top:b.offsetTop-24,behavior:calme?'auto':'smooth'});vers();const n=tour;setTimeout(()=>{if(n!==tour)return;const a=lui(x.h,t);a.classList.add('arr');d.replaceWith(a);vers()},calme?0:560)};
libre.onsubmit=e=>{e.preventDefault();e.stopPropagation();ecrit(libre.q)};

const zero=p=>{const g={nom:r.nom,tel:r.tel};dit={};notes=[];quest=[];r=p?{...g,projet:p.nom,type:p.types[0],ville:region(p.ville),lieu:p.ville,photo:p.img}:g;pas=0};
const ouvre=(p,s)=>{souhait=s||'';if(p||r.projet||!Object.keys(dit).length&&!quest.length)zero(p);pose(0);if(!M.open){avant=document.activeElement;M.showModal();dock.firstChild?.cale?.();document.documentElement.style.setProperty('--sb',innerWidth-document.documentElement.clientWidth+'px'),document.documentElement.classList.add('fige');bas();M.querySelector('.qz h2,.qc h2').focus({preventScroll:true})}};
const clore=()=>{if(!M.open||M.classList.contains('sort'))return;const fin=()=>{M.classList.remove('sort');M.close();document.documentElement.classList.remove('fige');avant?.focus?.({preventScroll:true})};if(calme)return fin();M.classList.add('sort');setTimeout(fin,240)};
M.querySelector('.rezo').onclick=()=>{const p=D.projets.find(p=>p.nom===r.projet);zero(p);pose(0)};M.querySelector('.fx2').onclick=clore;lance.onclick=()=>ouvre();
M.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();return clore()}const qb=[...dock.querySelectorAll('ol button')];if(qb.length&&/^Arrow(Up|Down)$/.test(e.key)&&!e.target.value){e.preventDefault();const k=qb.indexOf(document.activeElement),v=qb.findIndex(x=>x.matches('.vu'));return qb[(k<0?e.key==='ArrowDown'?v:v-1+qb.length:k+(e.key==='ArrowDown'?1:-1)+qb.length)%qb.length].focus()}if(e.key==='Enter'&&e.target.matches('.qz h2'))return dock.querySelector('.vu')?.click();if(e.target.matches('input')||e.ctrlKey||e.metaKey||e.altKey||!/^[1-9]$/.test(e.key))return;qb[e.key-1]?.click()});
/* Les photos des réponses arrivent avant le clic */
const demande=u=>{const s=u&&new URL(u,location.href).searchParams.get('projet');return s&&D.projets.find(p=>p.slug===s)};
let pret=0;const prepare=()=>{if(pret++)return;[...new Set([...Object.values(PORT),...Object.values(PHO)])].forEach(i=>new Image().src=image(i))};addEventListener('pointerover',e=>{if(e.target.closest?.('[data-assistant],.lance,a[href*="trouver-mon-projet/"]'))prepare()},{passive:true});
M.addEventListener('cancel',e=>{e.preventDefault();clore()});M.addEventListener('click',e=>{if(e.target===M)clore();else if(e.target.closest('.pjs a'))document.documentElement.classList.remove('fige'),M.close()});
document.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;const b=e.target.closest('[data-assistant],a[href*="trouver-mon-projet/"]');if(!b)return;e.preventDefault();e.stopPropagation();ouvre(D.projets.find(p=>p.nom===b.dataset.projet)||demande(b.href),b.dataset.souhait)},true);
/* Adresse directe /trouver-mon-projet/ : la fenêtre s'ouvre toute seule */
const direct=()=>{if([...document.querySelectorAll('[data-chat]')].some(e=>!e.closest('[hidden]')))ouvre(demande(location.href))};
addEventListener('hashchange',()=>setTimeout(direct,40));setTimeout(direct,0);

}

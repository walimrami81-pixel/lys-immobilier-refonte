/* ---- Langues : en français, le texte passe tel quel ; ailleurs, langues/xx.js donne le dictionnaire ---- */
window.lysT=window.lysL?(D=>{
 const N=s=>String(s).replace(/&nbsp;|[\u00a0\u202f]/g,' ').replace(/’/g,"'").replace(/\s+/g,' ').trim(),maj=s=>s[0].toUpperCase()+s.slice(1),min=s=>s[0].toLowerCase()+s.slice(1);
 const ech=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),M=D.p.map(([f,t])=>{const o=[];return[new RegExp('^'+ech(f).replace(/(de )?\\\{(\d)\\\}/g,(m,d,i)=>{o.push(+i);return(d?"(?:de |d')":'')+'(.+?)'})+'$'),t,o]});
 const mot=k=>{if(!k)return k;let x=D.d[k];if(x!=null)return x;x=D.d[maj(k)];if(x!=null&&k!==maj(k))return D.rtl?x:min(x);x=D.d[min(k)];if(x!=null)return maj(x)};
 const bout=g=>{const x=mot(g);if(x!=null)return x;for(const[a,b]of[[' ; ',D.pv],[', ',D.v],[' et ',D.et]])if(g.includes(a)){const L=g.split(a),R=[];for(let i=0;i<L.length;){let j=L.length,x;for(;j>i+1&&(x=mot(L.slice(i,j).join(a)))==null;)j--;R.push(j>i+1?x:bout(L[i]));i=Math.max(j,i+1)}return R.join(b)}return tente(g,1)??g};
 const tente=(k,n)=>{for(const[r,t,o]of M){if(n&&/^\{0\}[ :]/.test(t)&&t.length<12)continue;const m=r.exec(k);if(m)return t.replace(/\{(\d)\}/g,(x,i)=>bout(m[1+o.indexOf(+i)]))}};
 /* En arabe, une suite de nombres (téléphone, horaire) garde son ordre */
 const iso=s=>D.rtl?s.replace(/(?<![\d\u2066])[+]?\d+(?:[ \u00a0.:,/–-]{1,3}\d+)+/g,m=>'\u2066'+m+'\u2069'):s;
 const phrase=(s,brut)=>{const L=[],k=N(String(s).replace(/<a\s[^>]*>/g,m=>{L.push(m);return'<a>'}));if(!/[A-Za-zÀ-ÿ]/.test(k))return brut?s:iso(String(s));let x=mot(k)??tente(k);if(x==null)return;let i=0;if(!brut)x=iso(x);return x.replace(/<a>/g,()=>L[i++]??'<a>')};
 const T=(s,brut)=>s?phrase(s,brut)??s:s;
 T.cherche=phrase;
 T.html=h=>{h=String(h);if(D.rtl)h=h.replace('M5 12h14M13 6l6 6-6 6','\u0001').replace('M19 12H5M11 6l-6 6 6 6','M5 12h14M13 6l6 6-6 6').replace('\u0001','M19 12H5M11 6l-6 6 6 6').replace('M14.500 6l-6 6 6 6','\u0002').replace('M9.500 6l6 6-6 6','M14.500 6l-6 6 6 6').replace('\u0002','M9.500 6l6 6-6 6');if(!/<(?!\/?(a|b|br)\b)/.test(h)){const x=phrase(h);if(x!=null)return x}
  return h.replace(/(^|>)([^<>]*[A-Za-zÀ-ÿ\d][^<>]*)(?=<|$)/g,(m,a,t)=>a+(/^\s*/.exec(t)[0])+(phrase(t)??t.trim())+(/\s*$/.exec(t)[0])).replace(/\s(aria-label|placeholder|title|alt)="([^"]+)"/g,(m,n,v)=>` ${n}="${phrase(v,1)??v}"`)};
 return T})(window.lysL):Object.assign(x=>x,{html:x=>x});
/* Sens de lecture : -1 quand la page se lit de droite à gauche */
const SENS=document.documentElement.dir==='rtl'?-1:1;
{
const $$=(s,r=document)=>[...r.querySelectorAll(s)],R=document.documentElement;
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver'in window);
const racine=e=>e.closest('.page')||document;

/* ---- Animations ---- */
const mots=el=>{if(el.dataset.fait)return;el.dataset.fait=1;let i=0;const f=n=>{for(const c of[...n.childNodes])if(c.nodeType===3){const fr=document.createDocumentFragment();/* En arabe, un nom en lettres latines reste d'un seul tenant, sinon ses mots s'inversent */for(let t of(SENS<0?c.data.replace(/([A-Za-zÀ-ÿ0-9.+%]) (?=[A-Za-zÀ-ÿ0-9])/g,'$1\u0001'):c.data).split(/([ \n]+)/)){t=t.replaceAll('\u0001',' ');if(!t.trim()){fr.append(t?' ':'');continue}const s=document.createElement('span');s.className='mot';s.style.setProperty('--i',i++);s.textContent=t;fr.append(s)}c.replaceWith(fr)}else if(c.nodeType===1&&c.tagName!=='BR')f(c)};f(el)};
const odo=el=>{const t=el.textContent.trim();el.setAttribute('role','text');el.setAttribute('aria-label',t);el.innerHTML='<span class="odo" aria-hidden="true">'+[...t].map((c,i)=>/\d/.test(c)?`<i style="--i:${i}" data-c="${10+ +c}">${Array.from({length:20},(_,k)=>`<b${k===10+ +c?' class="vr"':''}>${k%10}</b>`).join('')}</i>`:`<i>${c===' '||c===' '?'&nbsp;':c}</i>`).join('')+'</span>'};
/* Arrivée depuis une autre page du site : le haut de page est déjà en place, seul le fondu joue. */
const venu=!calme&&'CSSViewTransitionRule'in window&&!!window.navigation?.activation?.from?.url&&new URL(navigation.activation.from.url).origin===location.origin&&navigation.activation.navigationType!=='reload';
if(!calme){R.classList.add('anim');
 $$('h1,h2:not(.libre),.gr1').forEach(mots);$$('[data-odo]').forEach(odo);
 $$('.g3,.g2,.etapes ol,.preuves,.dates,.quatre,.fiches,.trio,.etal,.tuiles,.plans').forEach(g=>[...g.children].forEach((c,i)=>{c.dataset.m='';c.style.setProperty('--d',i%4)}));
 const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('vu1');if(e.target.matches('[data-odo]'))requestAnimationFrame(()=>$$('i[data-c]',e.target).forEach(i=>i.style.transform=`translateY(${-i.dataset.c*5}%)`));io.unobserve(e.target)}},{rootMargin:'0px 0px -9% 0px',threshold:.08});
 const vis=$$('h1,h2,[data-m],[data-v],[data-odo],.geo,.scene,.geant').filter(e=>!e.classList.contains('gr1')),enHaut=venu?vis.filter(e=>{const r=e.getBoundingClientRect();return r.height&&r.top<innerHeight&&!e.matches('[data-odo],.geo,.scene,.geant')}):[];enHaut.forEach(e=>e.classList.add('net','vu1'));vis.forEach(e=>enHaut.includes(e)||io.observe(e));
 let att=0;const defil=()=>{att=0;const H=innerHeight;
  for(const f of $$('.hero .fd img,.fincta .fd img')){const r=f.closest('section').getBoundingClientRect();if(r.bottom>0&&r.top<H&&r.height)f.style.transform=f.closest('.hero')?`translateY(${Math.max(0,-r.top)*.28}px)`:`translateY(${Math.max(0,r.bottom-H)*.12}px)`}
  for(const g of $$('.gr1')){const r=g.getBoundingClientRect();if(!r.height)continue;const m=$$('.mot',g),p=(H*.86-r.top)/(H*.5);m.forEach((x,i)=>i/m.length<p&&x.classList.add('lu'))}};
 addEventListener('scroll',()=>{att||(att=requestAnimationFrame(defil))},{passive:true});addEventListener('resize',defil);window.lysDefil=defil;defil()}

/* ---- En-tête ---- */
let av=0;const tete=()=>{const y=scrollY;$$('.haut').forEach(h=>{h.classList.toggle('bref',y>70);if(h.classList.contains('photo'))h.classList.toggle('plein',y>((document.querySelector('.tetp,.ouv')||{offsetHeight:innerHeight}).offsetHeight-110));h.style.transform=y>av&&y>innerHeight&&!h.classList.contains('ouvert')?'translateY(-100%)':''});av=y};addEventListener('scroll',tete,{passive:true});tete();
const ferme=h=>{h.classList.remove('ouvert');$$('.mega',h).forEach(m=>m.classList.remove('on'));$$('[aria-expanded]',h).forEach(b=>b.setAttribute('aria-expanded',false));document.body.style.overflow=''};
const mega=(h,o)=>{h.querySelector('.mega').classList.toggle('on',o);h.querySelector('[data-mega]').setAttribute('aria-expanded',o);if(innerWidth>900)h.classList.toggle('ouvert',o)};
$$('.haut').forEach(h=>{const b=h.querySelector('[data-mega]');if(matchMedia('(hover:hover)').matches){b.addEventListener('pointerenter',()=>innerWidth>900&&mega(h,true));h.addEventListener('pointerleave',()=>innerWidth>900&&mega(h,false))}});
addEventListener('keydown',e=>{if(e.key==='Escape')$$('.haut').forEach(ferme)});addEventListener('pageshow',e=>{if(e.persisted)$$('.haut').forEach(ferme)});

/* ---- Filtres projets ---- */
const lu=(f,n)=>f.elements[n]?.value||'';
const coches=(f,n)=>[...f.querySelectorAll(`[name=${n}]:checked`)].map(x=>x.value);
/* Dans un même groupe un seul critère suffit ; entre groupes il les faut tous. « sauf » sert aux compteurs. */
const filtre=(c,f,sauf)=>{const d=c.dataset,[x,y]=(d.surf||'').split('-').map(Number),un=(n,t)=>{const l=n===sauf?[]:coches(f,n);return!l.length||l.some(t)};
 return un('type',v=>d.types.split(' ').includes(v))&&un('ville',v=>d.ville===v)&&un('envie',v=>d.envie.split(' ').includes(v))&&un('surface',v=>{const[a,b]=v.split('-').map(Number);return d.surf&&x<=b&&y>=a})&&lu(f,'q').toLowerCase().trim().split(/\s+/).filter(m=>m.length>1).every(m=>d.mots.includes(m))};
const g2=f=>racine(f).querySelector('[data-grille]');
const detail=(f,p,cs,n)=>{$$('[data-n]',f).forEach(s=>{const i=s.closest('label').querySelector('input'),k=cs.filter(c=>filtre(c,f,i.name)&&(i.name==='type'?c.dataset.types.split(' ').includes(i.value):c.dataset.ville===i.value)).length;s.textContent=k;s.closest('label').classList.toggle('zero',!k&&!i.checked)});
 const on=$$('input:checked',f),q=lu(f,'q').trim(),nb=on.length+(q?1:0),u=p.querySelector('[data-puces]');u.replaceChildren(...on.map(i=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=(i.parentNode.querySelector('b')||i.nextElementSibling).textContent.trim();b.setAttribute('aria-label',lysT('Retirer '+b.textContent,1));b.onclick=()=>{i.checked=false;glisse(g2(f),'.carte',()=>maj(f))};li.append(b);return li}));
 const nf=p.querySelector('[data-nf]');nf.hidden=!nb;nf.textContent=nb;f.querySelector('.eff').hidden=!nb;f.querySelector('[data-voir]').textContent=lysT(n?`Voir ${n>1?`les ${n} projets`:'le projet'}`:'Aucun projet')};
let tourG;
const glisse=(g,sel,go)=>{if(calme||!document.startViewTransition||!g)return go();const l=$$(sel,g);l.forEach((x,i)=>x.style.viewTransitionName='c'+i);R.classList.add('tri');const t=tourG=document.startViewTransition(go);t.ready.catch(()=>{});t.finished.catch(()=>{}).finally(()=>{if(tourG!==t)return;l.forEach(x=>x.style.viewTransitionName='');R.classList.remove('tri')})};
const maj=f=>{const p=racine(f),g=p.querySelector('[data-grille]');if(g){const cs=$$('.carte',g),n=cs.filter(c=>{const k=filtre(c,f);c.hidden=!k;if(k)c.classList.add('vu1');return k}).length;p.querySelector('[data-bilan]').textContent=lysT(n?`${n} projet${n>1?'s':''}`:'Aucun projet');p.querySelector('[data-vide]').hidden=n>0;detail(f,p,cs,n)}
 else{const P=JSON.parse(f.dataset.index),n=P.filter(([t,v,s])=>(!lu(f,'type')||t.split(' ').includes(lu(f,'type')))&&(!lu(f,'ville')||v===lu(f,'ville'))&&(!lu(f,'surface')||(s&&(([a,b])=>s[0]<=b&&s[1]>=a)(lu(f,'surface').split('-').map(Number))))).length;const b=f.querySelector('[data-compte]');b.textContent=b.dataset.t=lysT(n?`Voir ${n>1?`les ${n} projets`:'le projet'}`:'Aucun projet')}};
const lire=(r,q)=>$$('[data-cherche]',r).forEach(f=>{const p=new URLSearchParams(q);if(racine(f).querySelector('[data-grille]')){f.elements.q.value=p.get('q')||'';for(const n of['type','ville','surface','envie'])f.querySelectorAll(`[name=${n}]`).forEach(i=>i.checked=p.getAll(n).includes(i.value))}maj(f)});
addEventListener('input',e=>{const f=e.target.closest('[data-cherche]');if(f)glisse(racine(f).querySelector('[data-grille]'),'.carte',()=>maj(f));const s=e.target.closest('[data-simu]');if(s)simu(s)});

/* ---- Simulateur ---- */
const nf=n=>Math.round(n).toLocaleString('fr-FR').replace(/\s/g,' ');
const simu=f=>{const v=n=>+f.elements[n].value,P=v('prix'),ap=P*v('apport')/100,K=P-ap,n=v('duree')*12,t=v('taux')/1200,m=t?K*t/(1-(1+t)**-n):K/n,box=f.closest('.simu'),set=(k,x)=>box.querySelector(`[data-o=${k}]`).textContent=x;
 set('prix',nf(P)+' DH');set('apport',nf(ap)+' DH');set('duree',v('duree')+' ans');set('taux',v('taux').toFixed(2).replace('.',',')+' %');set('m',nf(m));set('k',nf(K)+' DH');set('int',nf(m*n-K)+' DH');set('ap2',nf(ap)+' DH');
 const b=$$('.barre i',box);[K,m*n-K,ap].forEach((x,i)=>b[i].style.flex=x);
 for(const i of $$('input[type=range]',f))i.style.setProperty('--v',(i.value-i.min)/(i.max-i.min)*100+'%')};$$('[data-simu]').forEach(simu);

/* ---- Quiz ---- */
const Q=new WeakMap,ORD=['type','usage','ville','surface','budget'];
const quiz=(z,q)=>{const s={r:{},l:{},i:0};Q.set(z,s);const t=new URLSearchParams(q||'').get('type'),b=t&&z.querySelector(`[data-etape=type] [data-val="${t}"]`);if(b){s.r.type=t;s.l.type=b.querySelector('b').textContent;s.i=1}montre(z)};
const etapes=s=>ORD.filter(k=>k!=='surface'||['appartement','terrain'].includes(s.r.type));
const montre=z=>{const s=Q.get(z),E=etapes(s),fini=s.i>=E.length;$$('[data-etape]',z).forEach(e=>e.hidden=fini||e.dataset.etape!==E[s.i]);if(!fini&&E[s.i]==='surface')$$('[data-pour]',z).forEach(d=>d.hidden=d.dataset.pour!==s.r.type);
 z.querySelector('[data-resu]').hidden=!fini;z.querySelector('[data-pos]').textContent=fini?'Vos projets':`${s.i+1} sur ${E.length}`;z.querySelector('.jauge i').style.width=(fini?100:(s.i+1)/(E.length+1)*100)+'%';z.querySelector('[data-retour]').disabled=!s.i;if(fini)resultats(z,s);
 const h=z.querySelector('[data-etape]:not([hidden]) h1,[data-resu]:not([hidden]) h1');if(h){h.classList.add('vu1');if(s.pas){scrollTo({top:0});h.tabIndex=-1;h.focus({preventScroll:true})}}s.pas=1};
const resultats=(z,s)=>{const r=s.r,c=$$('[data-resu] .carte',z).map(e=>{const w=[];let n=0;const d=e.dataset;if(d.types.split(' ').includes(r.type))n+=20;if(r.ville&&(r.ville===d.ville||(r.ville==='Casablanca'&&d.ville!=='Marrakech'))){n+=9;w.push('dans la zone choisie')}
  const[x,y]=(d.surf||'').split('-').map(Number),[a,b]=(r.surface||'').split('-').map(Number);if(r.surface&&d.surf&&x<=b&&y>=a){n+=5;w.push('à la bonne surface')}
  if(r.budget==='0-300'&&d.nom==='Abraj Al Mouhit'){n+=12;w.push('à 250 000 DH')}if(r.usage==='vacances'&&/plage|golf|océan/.test(d.mots)){n+=2;w.push(/golf/.test(d.mots)?'près d’un golf':'près de la mer')}if(r.usage==='activite'&&/commerc|bureau|hôtel/.test(d.mots)){n+=3;w.push('avec des lots ou locaux professionnels')}
  return{e,n,w}}).sort((a,b)=>b.n-a.n),ok=c.filter(x=>x.n>=20).slice(0,3),g=c[0].e.parentNode;c.forEach(x=>{x.e.hidden=!ok.includes(x);x.e.classList.add('vu1');const p=x.e.querySelector('.rai')||x.e.querySelector('.tx').appendChild(Object.assign(document.createElement('p'),{className:'rai'}));p.textContent=x.w.length?x.w.join(', ').replace(/^./,m=>m.toUpperCase()):''});ok.forEach(x=>g.append(x.e));
 const zone=!r.ville||ok.some(x=>x.w[0]==='dans la zone choisie');z.querySelector('[data-mot]').textContent=zone?`${ok.length>1?ok.length+' projets correspondent':'Un projet correspond'} à vos réponses.`:'Nous n’avons pas ce type de bien dans cette zone aujourd’hui. Voici où il existe chez nous.';
 z.querySelector('[data-reps]').replaceChildren(...etapes(s).map(k=>Object.assign(document.createElement('li'),{textContent:s.l[k]})));const f=z.querySelector('[data-demande]');f.dataset.plus='Mes réponses : '+etapes(s).map(k=>s.l[k]).join(', ')+'.';f.elements.projet.value=[...f.elements.projet.options].find(o=>o.text.startsWith(ok[0].e.dataset.nom))?.value||f.elements.projet.value};
const demarre=(r,q)=>$$('[data-quiz]',r).forEach(z=>quiz(z,q));

/* ---- Formulaires ---- */
addEventListener('submit',e=>{const f=e.target;
 if(f.matches('[data-cherche]')){if(racine(f).querySelector('[data-grille]')){e.preventDefault();return}
  const vides=[...f.elements].filter(x=>x.name&&!x.value);if(window.lysGo){e.preventDefault();const d=new FormData(f);vides.forEach(x=>d.delete(x.name));lysGo('#/nos-projets/?'+new URLSearchParams(d))}else{vides.forEach(x=>x.disabled=true);setTimeout(()=>vides.forEach(x=>x.disabled=false))}}
 if(f.matches('[data-simu]'))e.preventDefault();
 if(f.matches('[data-demande]')){e.preventDefault();const d=new FormData(f),nom=[d.get('prenom'),d.get('nom')].filter(Boolean).join(' '),t=[`Bonjour, je suis ${nom} (${d.get('tel')}).`,d.get('projet')&&`Projet : ${d.get('projet')}.`,d.get('objet')&&`Demande : ${d.get('objet').replace(/^./,c=>c.toLowerCase())}.`,d.get('mel')&&`E-mail : ${d.get('mel')}.`,f.dataset.plus,d.get('message')].filter(Boolean).map((x,i,l)=>x===d.get('message')?x:lysT(x,1)).join(' '),mail=e.submitter?.value==='mail',u=mail?`mailto:contact@lysimmobilier.com?subject=${encodeURIComponent(lysT('Demande : '+(d.get('projet')||'site')+'.',1))}&body=${encodeURIComponent(t)}`:`https://wa.me/${f.dataset.wa}?text=${encodeURIComponent(t)}`;
  window.lysCrm?.({nom,tel:d.get('tel'),projet:d.get('projet'),souhait:d.get('objet')||'',message:t});
  const s=f.querySelector('[data-etat]');s.textContent=lysT((mail?'Votre messagerie s’ouvre.':'WhatsApp s’ouvre.')+' Il reste à appuyer sur Envoyer.')+' ';const a=Object.assign(document.createElement('a'),{href:u,target:'_blank',rel:'noopener',textContent:lysT('Rien ne s’ouvre ? Touchez ici.')});s.append(a);a.click()}});

/* ---- Clics ---- */
const L=document.getElementById('loupe');
addEventListener('click',e=>{const t=s=>e.target.closest?.(s);let x;
 if(x=t('.burger')){const h=x.closest('.haut'),o=!h.classList.contains('ouvert');o?(h.classList.add('ouvert'),x.setAttribute('aria-expanded',true),document.body.style.overflow='hidden'):ferme(h)}
 else if(x=t('[data-mega]')){const h=x.closest('.haut'),m=h.querySelector('.mega');if(e.detail===0||innerWidth<=900||!matchMedia('(hover:hover)').matches)mega(h,!m.classList.contains('on'))}
 else if(x=t('.haut a')){const h=x.closest('.haut'),a=x;setTimeout(()=>{if(e.defaultPrevented||a.target||a.origin!==location.origin||a.pathname===location.pathname)ferme(h)})}
 if(x=t('.acc button,.qr button')){const a=x.closest('article,.qr>div'),o=!a.classList.contains('on');if(o||x.closest('.qr')){$$('.on',a.parentNode).forEach(y=>{y.classList.remove('on');y.querySelector('button').setAttribute('aria-expanded',false)});a.classList.toggle('on',o);x.setAttribute('aria-expanded',o)}}
 if(x=t('[data-zoom]')){const i=x.querySelector('img').cloneNode();i.removeAttribute('loading');i.removeAttribute('style');L.querySelector('div').replaceChildren(i);L.querySelector('p').textContent=x.dataset.zoom;L.showModal()}
 if(e.target===L||t('[data-ferme]'))L.close();
 if(x=t('[data-reset]')){const f=racine(x).querySelector('[data-cherche]');f.reset();glisse(racine(f).querySelector('[data-grille]'),'.carte',()=>maj(f))}
 if(x=t('[data-filtres]')){const l=x.closest('.lsp'),o=l.classList.toggle('ouvert');document.documentElement.classList.toggle('filt-on',o);l.querySelector('.ouvf').setAttribute('aria-expanded',o);if(!o)l.scrollIntoView({behavior:calme?'auto':'smooth',block:'start'})}
 if(x=t('[data-cat-b]')){$$('[data-cat-b]',x.parentNode).forEach(b=>b.setAttribute('aria-pressed',b===x));$$('[data-cat]',racine(x)).forEach(a=>{a.hidden=!!x.dataset.catB&&a.dataset.cat!==x.dataset.catB;a.classList.add('vu1')})}
 if(x=t('[data-onglet]')){const b=x.closest('.papier');$$('[data-onglet]',b).forEach(o=>o.setAttribute('aria-selected',o===x));$$('[data-liste]',b).forEach(l=>l.hidden=l.dataset.liste!==x.dataset.onglet);coche(b)}
 if(x=t('[data-val]')){const z=x.closest('[data-quiz]'),s=Q.get(z),k=x.closest('[data-etape]').dataset.etape;s.r[k]=x.dataset.val;s.l[k]=x.querySelector('b').textContent;$$('[data-val]',x.closest('[data-etape]')).forEach(b=>b.classList.toggle('on',b===x));setTimeout(()=>{s.i=etapes(s).indexOf(k)+1;montre(z)},calme?0:260)}
 if(x=t('[data-retour]')){const z=x.closest('[data-quiz]'),s=Q.get(z);s.i=Math.max(0,s.i-1);montre(z)}
 if(x=t('[data-refaire]')){const z=x.closest('[data-quiz]');quiz(z);scrollTo({top:0})}});
const coche=b=>{const l=b.querySelector('[data-liste]:not([hidden])'),c=$$('input',l);b.querySelector('[data-coche]').textContent=`${c.filter(i=>i.checked).length} sur ${c.length} vérifiés`};
addEventListener('change',e=>{const b=e.target.closest('.papier');if(b)coche(b)});
for(const t of['pointerover','focusin'])addEventListener(t,e=>{const a=e.target.closest?.('[data-v-l]');if(a)$$('.geo .v',racine(a)).forEach(v=>v.classList.toggle('on',v.dataset.ville===a.dataset.vL))});

/* ---- Accueil ---- */
$$('.ouv').forEach(o=>{const v=$$('[data-vue]',o),b=$$('[data-vue-b]',o);b.forEach((x,i)=>x.onclick=()=>{if(v[i].classList.contains('on'))return;v.forEach(y=>{y.classList.remove('av');if(y.classList.contains('on')){y.classList.remove('on');y.classList.add('av')}});v[i].classList.add('on');b.forEach(y=>y.setAttribute('aria-pressed',y===x));o.querySelector('[data-legende]').textContent=x.dataset.l})});
$$('[data-tc]').forEach(s=>{const f=$$('figure',s),l=$$('li',s),va=()=>{const H=s.offsetHeight-innerHeight;if(calme||H<=0)return;const p=Math.min(.999,Math.max(0,-s.getBoundingClientRect().top/H))*4;f.forEach((x,i)=>{if(i){const t=Math.min(1,Math.max(0,(p-i+.22)/.44)),e=1-(1-t)**3;x.style.clipPath=`inset(${100-e*100}% 0 0)`}});const k=Math.min(3,Math.floor(p+.02));l.forEach((x,i)=>x.classList.toggle('on',i===k))};
addEventListener('scroll',va,{passive:true});addEventListener('resize',va);va();$$('[data-tc-b]',s).forEach((b,i)=>b.onclick=()=>{if(calme){l.forEach((x,j)=>x.classList.toggle('on',i===j));f.forEach((x,j)=>x.style.clipPath=j<=i?'inset(0)':'inset(100% 0 0)')}else scrollTo({top:s.getBoundingClientRect().top+scrollY+(s.offsetHeight-innerHeight)*(i+.4)/4,behavior:'smooth'})})});
$$('[data-allume]').forEach(s=>{const go=()=>{const t=s.querySelector('[name=at]:checked'),v=s.querySelector('[name=av]:checked'),a=$$('.mur a',s),ok=a.filter(x=>{const k=x.dataset.types.split(' ').includes(t.value)&&(!v.value||(v.value==='Marrakech')===(x.dataset.ville==='Marrakech'));x.classList.toggle('ok',k);return k});
s.querySelector('[data-rs]').textContent=ok.length?`${ok.length} projet${ok.length>1?'s':''} pour vous`:'Pas encore de projet ici. Essayez l’autre région.';const m=`Bonjour, je cherche ${t.nextElementSibling.textContent.toLowerCase()}${v.value?' du côté de '+v.value:''}. `+(ok.length?`Je voudrais les prix de : ${ok.map(x=>x.dataset.nom).join(', ')}.`:'Avez-vous un projet à venir ?');s.querySelector('[data-env]').href=`https://wa.me/${s.dataset.wa}?text=${encodeURIComponent(m)}`};s.addEventListener('change',go);go()});
$$('[data-rail]').forEach(r=>{const s=r.closest('section'),f=$$('figure',r),d=$$('[data-points] i',s);let k=0;const pos=i=>f[i].offsetLeft-f[0].offsetLeft,vers=i=>r.scrollTo({left:pos(Math.max(0,Math.min(f.length-1,i))),behavior:calme?'auto':'smooth'});r.addEventListener('scroll',()=>{const fin=r.scrollLeft>=r.scrollWidth-r.clientWidth-4;k=fin?f.length-1:f.reduce((b,x,i)=>Math.abs(pos(i)-r.scrollLeft)<Math.abs(pos(b)-r.scrollLeft)?i:b,0);d.forEach((x,i)=>x.classList.toggle('on',i===k))},{passive:true});s.querySelector('[data-prec]').onclick=()=>vers(k-1);s.querySelector('[data-suiv]').onclick=()=>vers(k+1)});

$$('[data-blog]').forEach(s=>{const q=s.querySelector('[data-bq]'),b=$$('[data-bc]',s),u=s.querySelector('[data-une]');let c='';const go=()=>{const m=q.value.toLowerCase().trim(),f=!!(c||m);let n=0;$$('.ar',s).forEach(a=>{const k=f?(!c||a.dataset.cat===c)&&a.dataset.mots.includes(m):!('haut'in a.dataset);a.hidden=!k;n+=k});u.hidden=f;s.classList.toggle('filtre',f);s.querySelector('[data-titre-blog]').textContent=lysT(f?`${n} article${n>1||!n&&window.lysL?'s':''}`:'Autres articles');s.querySelector('[data-rien]').hidden=n>0};q.oninput=go;b.forEach(x=>x.onclick=()=>{c=x.dataset.bc;b.forEach(y=>y.setAttribute('aria-pressed',y===x));glisse(s,'.ar',go)})});
/* Vidéos : la lecture remplace l'image */
addEventListener('click',e=>{const b=e.target.closest('[data-film]');if(!b)return;$$('video.lec7').forEach(v=>v.pause());const v=Object.assign(document.createElement('video'),{src:b.dataset.film,controls:true,autoplay:true,playsInline:true,className:'lec7'});v.setAttribute('aria-label',b.getAttribute('aria-label').replace('Lire la vidéo : ',''));b.replaceWith(v);v.focus();v.play().catch(()=>{})});
/* Reels : défilement continu, au doigt ou à la souris (repris de la version de Djibril) */
$$('[data-reels]').forEach(s=>{const c=s.querySelector('.cad7,.def8'),p=c.firstElementChild,n=p.children.length/2,bt=s.querySelector('[data-pause]'),lent=+s.dataset.pas||6,fl=$$('[data-av]',s),marge=()=>{if(!s.dataset.pas)return 0;const r=s.querySelector('h2').getBoundingClientRect();return SENS>0?r.left:document.documentElement.clientWidth-r.right};if(calme){fl.forEach(b=>b.onclick=()=>c.scrollBy({left:SENS*b.dataset.av*p.children[0].offsetWidth}));return}c.classList.add('va');let id=0,av=0,x=0,al=0,el=0,su=0,st=0,d=null,gl=0;x=-marge();fl.forEach(b=>b.onclick=()=>{el=b.dataset.av*3.5*SENS*(p.children[1].offsetLeft-p.children[0].offsetLeft)});const pas=t=>{const dt=Math.min(.05,(t-(av||t))/1e3);av=t;const tour=SENS*(p.children[n].getBoundingClientRect().left-p.children[0].getBoundingClientRect().left);al+=((st||su||d||c.querySelector(':focus-visible')?0:tour/n/lent)-al)*Math.min(1,dt*5);if(!d){x+=(al+el)*dt;el*=Math.exp(-dt*3.5)}x=((x%tour)+tour)%tour;p.style.transform=`translate3d(${-SENS*x}px,0,0)`;id=requestAnimationFrame(pas)};
 new IntersectionObserver(e=>{cancelAnimationFrame(id);av=0;if(e[e.length-1].isIntersecting)id=requestAnimationFrame(pas)}).observe(c);
 if(bt)bt.onclick=()=>{st=!st;s.classList.toggle('arret',st);bt.setAttribute('aria-label',st?'Relancer le défilement':'Mettre le défilement en pause')};
 c.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')su=1});c.addEventListener('pointerleave',()=>su=0);
 c.addEventListener('pointerdown',e=>{if(!e.button){d={x:e.clientX,t:e.timeStamp,p:0};el=0}});
 addEventListener('pointermove',e=>{if(!d)return;const k=SENS*(e.clientX-d.x);x-=k;el=Math.max(-1800,Math.min(1800,-k/Math.max(1,e.timeStamp-d.t)*1e3));d={x:e.clientX,t:e.timeStamp,p:d.p+Math.abs(k)}});
 const fin=e=>{if(!d)return;gl=d.p>8;if(e.timeStamp-d.t>90)el=0;d=null};addEventListener('pointerup',fin);addEventListener('pointercancel',fin);
 c.addEventListener('click',e=>{if(gl&&e.detail)e.preventDefault();gl=0},true);
 c.addEventListener('focusin',e=>{c.scrollLeft=0;const l=e.target.closest('li');if(l&&e.target.matches(':focus-visible')){x=(SENS>0?l.offsetLeft:p.offsetWidth-l.offsetLeft-l.offsetWidth)-marge();al=el=0}})});

/* ---- Ouverture, heure de Casablanca ---- */
try{const f=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Casablanca',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),g=t=>f.find(x=>x.type===t).value,j=g('weekday'),m=+g('hour')*60+ +g('minute'),fin=j==='Sat'?720:j==='Sun'?0:1110,ouv=fin&&m>=540&&m<fin;
$$('[data-ouvert]').forEach(e=>e.textContent=lysT(ouv?`Ouvert jusqu'à ${fin===720?'12 h':'18 h 30'}`:fin&&m<540?"Ouvre aujourd'hui à 9 h":(j==='Sat'||j==='Sun')?'Ouvre lundi à 9 h':'Ouvre demain à 9 h'))}catch{}
window.lysPage=(el,q)=>{lire(el,q);demarre(el,q);window.lysDefil?.();tete()};
if(!window.lysGo){lire(document,location.search);demarre(document,location.search)}else $$('.page:not([hidden])').forEach(p=>lysPage(p,''));
}

/* Sur mobile, les icônes de côté s'effacent devant le formulaire. */
if('IntersectionObserver'in window){const f=document.querySelector('.fincta .demande,.cont .demande');if(f)new IntersectionObserver(([x])=>document.body.classList.toggle('form-vu',x.isIntersecting),{threshold:.35}).observe(f)}

/* Process : l'image suit l'étape */
{const $$=(s,e=document)=>[...e.querySelectorAll(s)],calme=matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver'in window);
$$('[data-proc]').forEach(g=>{const L=$$('li',g),V=$$('.pv div',g);const va=k=>{L.forEach((x,i)=>x.classList.toggle('on',i===k));V.forEach((x,i)=>x.classList.toggle('on',i===k))};
 L.forEach((l,i)=>{l.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')va(i)});l.firstElementChild.addEventListener('click',()=>va(i));l.firstElementChild.addEventListener('focus',()=>va(i));l.addEventListener('animationend',()=>va((i+1)%L.length))});
 if(!calme)new IntersectionObserver(([x])=>g.classList.toggle('va',x.isIntersecting),{threshold:.3}).observe(g)});
/* Services : un panneau ouvert à la fois */
$$('[data-serv]').forEach(g=>{const A=$$('article',g),ou=k=>A.forEach((x,i)=>{x.classList.toggle('on',i===k);x.querySelector('button').setAttribute('aria-expanded',i===k)});A.forEach((x,i)=>{x.querySelector('button').addEventListener('click',()=>ou(i));x.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&innerWidth>1180)ou(i)})})});
/* Introduction : le texte suit le défilement */
$$('[data-intro]').forEach(s=>{const M=$$('.mw',s);if(calme){M.forEach(m=>m.classList.add('lu'));s.classList.add('fini');return}new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();s.classList.add('fini');M.forEach((m,i)=>setTimeout(()=>m.classList.add('lu'),i*32))},{rootMargin:'0px 0px -12% 0px'}).observe(s.querySelector('h2'))});
}

/* ---- Langues ---- */
addEventListener('click',e=>{const b=e.target.closest('[data-langues]');document.querySelectorAll('.lgs').forEach(l=>{const o=b&&l.contains(b)&&!l.classList.contains('on');l.classList.toggle('on',!!o);l.firstElementChild.setAttribute('aria-expanded',!!o)})});
addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.lgs.on').forEach(l=>{l.classList.remove('on');l.firstElementChild.setAttribute('aria-expanded','false')})});

/* ---- Hero : secours sans animation-timeline ---- */
if(!CSS.supports('animation-timeline: scroll()')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const o=document.querySelector('.accueil .ouv')||document.querySelector('.ouv');if(o){const i=o.querySelector('.vue img'),d=o.querySelector('.dit');let c=0,id=0;const f=()=>{const h=o.offsetHeight,v=Math.min(1,scrollY/h);c+=(v-c)*.18;if(Math.abs(v-c)<.0005)c=v;i.style.transform=`translate3d(0,${c*38}%,0) scale(${1+c*.06})`;const k=Math.min(1,c/.46);d.style.opacity=1-k;d.style.transform=`translate3d(0,${-k*24}px,0)`;id=c===v?0:requestAnimationFrame(f)};addEventListener('scroll',()=>{if(!id)id=requestAnimationFrame(f)},{passive:true});f()}}

/* ---- Accueil : la frise avance avec le défilement ---- */
{const s=document.querySelector('[data-frise]');if(s&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&innerHeight>=520){const cd=s.firstElementChild,pi=cd.firstElementChild,li=cd.lastElementChild,F=[...pi.children],I=F.map(f=>f.querySelector('.im13 img'));let D=0,L=[],W=0,H=0,c=-1,av=0,id=0,w0=0,vus=0;
s.classList.add('vif');
const mesure=()=>{W=innerWidth;w0=W;H=cd.offsetHeight;const t=pi.style.transform;pi.style.transform='none';D=pi.offsetWidth-W;L=F.map(f=>[SENS>0?f.offsetLeft:pi.offsetWidth-f.offsetLeft-f.offsetWidth,f.offsetWidth]);pi.style.transform=t;s.style.height=H+H*.24+D+'px'};
const pose=()=>{const x=c*D;pi.style.transform=`translate3d(${-SENS*x}px,0,0)`;li.style.setProperty('--k',c);I.forEach((im,i)=>{if(!im)return;const[l,w]=L[i],k=Math.min(1,Math.max(0,(W-(l-x))/(W+w)));im.style.transform=`translate3d(${-SENS*k*12.2}%,0,0)`})};
const pas=t=>{const dt=Math.min(.05,(t-(av||t-16))/1e3);av=t;const r=s.getBoundingClientRect(),v=Math.min(1,Math.max(0,(-r.top-H*.08)/D));if(c<0)c=v;c+=(v-c)*(1-Math.exp(-dt*(W<900?16:9)));if(Math.abs(v-c)*D<.3)c=v;pose();if(vus<F.length&&r.top<innerHeight*.55)F.forEach((f,i)=>{if(!f.classList.contains('vu13')&&L[i][0]-c*D<W*(W<900?1.06:.92)){f.classList.add('vu13');vus++}});id=c!==v?requestAnimationFrame(pas):0;if(!id)av=0};
const go=()=>{if(!id)id=requestAnimationFrame(pas)};
mesure();c=-1;go();addEventListener('scroll',()=>{const r=s.getBoundingClientRect();if(r.top<innerHeight*1.2&&r.bottom>-innerHeight*.2)go()},{passive:true});
let rz;addEventListener('resize',()=>{if(innerWidth===w0&&W<900)return;clearTimeout(rz);rz=setTimeout(()=>{mesure();go()},120)});if(document.fonts)document.fonts.ready.then(()=>{mesure();go()});
new IntersectionObserver((e,o)=>{if(!e[0].isIntersecting)return;o.disconnect();I.forEach(i=>{if(i){i.loading='eager';i.decode&&i.decode().catch(()=>{})}})},{rootMargin:'1400px'}).observe(s);
s.addEventListener('focusin',e=>{const i=F.findIndex(f=>f.contains(e.target));if(i<1)return;scrollTo({top:scrollY+s.getBoundingClientRect().top+H*.08+Math.min(D,L[i][0]-60)})})}}

{const s=document.querySelector('[data-pp14]');if(s&&!matchMedia('(prefers-reduced-motion:reduce)').matches){s.classList.add('an14');const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v14');o.unobserve(e.target)}}),{rootMargin:'0px 0px -12% 0px'});s.querySelectorAll('.pp14 .w,li,ol').forEach(e=>o.observe(e));const im=s.querySelector('.im14');new IntersectionObserver((e,q)=>{if(e.some(x=>x.isIntersecting)){im.classList.add('v14');q.disconnect()}},{threshold:.08}).observe(s.querySelector('.w'))}}
{const s=document.querySelector('[data-co20]');if(s&&!matchMedia('(prefers-reduced-motion:reduce)').matches){s.classList.add('an20');const o=new IntersectionObserver(E=>E.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v20');o.unobserve(e.target)}}),{rootMargin:'0px 0px -14% 0px'});s.querySelectorAll('li').forEach(l=>o.observe(l))}}

/* ---- Passage de page : la page et sa photo d'ouverture sont prêtes avant le clic ---- */
{const PH={"/":["h-akenza*","oceanid","atlas-luxury","lilia-flores"],"/nos-projets/":["h-jardin*","oceanid","lilia-flores","abraj"],"/notre-groupe/":["hero*","vid-cityzen","ig2","ig5"],"/journal/":["oceanid-piscine*","a-salon","a-dossier","ville-bou"],"/journal/acheter-sur-plan-au-maroc/":["oceanid-piscine*","a-facade","a-salon"],"/journal/aide-directe-au-logement/":["a-salon","a-dossier","oceanid-piscine*"],"/journal/frais-achat-immobilier-maroc/":["a-dossier","a-salon","oceanid-piscine*"],"/journal/acheter-un-terrain-a-batir/":["ville-bou","city-zen-villa","oceanid-piscine*"],"/journal/construire-sa-villa/":["city-zen-villa","ville-bou","oceanid-piscine*"],"/journal/vivre-a-dar-bouazza/":["a-cote","oceanid-piscine*","a-salon"],"/promotion-immobiliere-au-maroc/":["a-facade","oceanid-piscine*","a-salon"],"/livraison-de-la-premiere-tranche-des-lots-de-terrains-pour-villas-du-projet-city-zen-a-bouskoura/":["city-zen-vue","abraj-facade","oceanid-piscine*"],"/en-video-decouvrez-les-details-du-premier-projet-de-logement-economique-du-groupe-lys-immo-a-casablanca/":["abraj-facade","city-zen-vue","oceanid-piscine*"],"/trouver-mon-projet/":["h-jardin*"]},vu=new Set,eco=navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||''),base=new URL(document.querySelector('link[rel=stylesheet]')?.href||'./',location.href);
const u=x=>new URL('img/'+x+'.webp',base).href,charge=n=>{if(vu.has(n))return;vu.add(n);const i=new Image,s=n.replace('*','');i.fetchPriority='low';if(n.endsWith('*')){i.sizes='(max-width:600px) 1px, 2200px';i.srcset=`${u(s+'-t')} 900w, ${u(s)} 2200w`}else i.src=u(s)};
const photo=(c,k=1)=>{const l=typeof PH==='object'&&PH[c.replace(/^\/(en|nl|ma)(?=\/)/,'')];if(l)l.slice(0,k).forEach(charge)};
const pret=a=>{if(!a||a.target||a.origin!==location.origin||a.pathname===location.pathname||!/\/$/.test(a.pathname))return;if(!vu.has(a.pathname)){vu.add(a.pathname);document.head.append(Object.assign(document.createElement('link'),{rel:'prefetch',href:a.pathname+a.search,as:'document'}))}photo(a.pathname,innerWidth>900?4:2)};
if(location.protocol!=='file:'){for(const t of['pointerover','pointerdown','focusin'])addEventListener(t,e=>pret(e.target.closest?.('a[href]')),{passive:true});
if(!eco){const tous=()=>document.querySelectorAll('.haut .nav a[href],.haut .logo').forEach(a=>a.origin===location.origin&&photo(a.pathname));addEventListener('click',e=>{if(e.target.closest?.('.burger'))tous()});addEventListener('load',()=>setTimeout(()=>(window.requestIdleCallback||setTimeout)(()=>{photo('/nos-projets/');photo('/')}),1200))}}}

/* ---- Mesure d'audience Vercel : uniquement sur le site en ligne ---- */
if(/(^|\.)(vercel\.app|lysimmobilier\.com)$/.test(location.hostname)){const s=document.createElement('script');s.defer=true;s.src='/_vercel/insights/script.js';document.head.append(s)}

// Découpe une page en textes traduisibles, et les remplace. Une seule règle pour l'extraction et pour l'écriture.
export const norme=s=>s.replace(/&nbsp;|[\u00a0\u202f]/g,' ').replace(/[’]/g,"'").replace(/\s+/g,' ').trim();
const VIDES=new Set('area base br col embed hr img input link meta source track wbr path circle rect'.split(' ')),DEDANS=new Set(['br','b','strong','em','a']);
const ATT=/\s(alt|aria-label|title|placeholder|data-t|data-zoom|data-l)="([^"]*)"/g;
const lettre=s=>/[A-Za-zÀ-ÿ]/.test(s.replace(/&\w+;|<[^>]*>/g,''));
function arbre(h){const racine={t:'#',a:0,b:h.length,ia:0,ib:h.length,e:[]},pile=[racine],re=/<!--[\s\S]*?-->|<!DOCTYPE[^>]*>|<\/([\w-]+)>|<([\w-]+)((?:"[^"]*"|'[^']*'|[^>"'])*)>/gi;let m,p=0;
 const texte=(a,b)=>{if(b>a&&h.slice(a,b).trim())pile.at(-1).e.push({t:'',a,b})};
 while(m=re.exec(h)){texte(p,m.index);p=re.lastIndex;if(m[1]){const i=pile.findLastIndex(x=>x.t===m[1].toLowerCase());if(i>0){while(pile.length>i+1)pile.pop();const n=pile.pop();n.ib=m.index;n.b=p}}
  else if(m[2]){const t=m[2].toLowerCase(),n={t,att:m[3],a:m.index,ia:p,ib:p,b:p,e:[]};pile.at(-1).e.push(n);if(!VIDES.has(t)&&!/\/$/.test(m[3])){if(t==='script'||t==='style'){const f=h.indexOf('</'+t,p);n.ib=f;p=re.lastIndex=h.indexOf('>',f)+1;n.b=p}else pile.push(n)}}}
 texte(p,h.length);return racine}
const simple=n=>!n.t||DEDANS.has(n.t)&&(n.t==='a'||!(n.att||'').trim())&&n.e.every(simple);
const mw=n=>n.t==='span'&&/class="mw"/.test(n.att||'');
/* tr(texte, sorte) rend la traduction ; les balises <a> gardent leurs attributs, dans l'ordre */
const FIN=' | Lys Immobilier';
export function parcourt(h,tr0){const tr=(k,s)=>{if(!k.endsWith(FIN))return tr0(k,s);const x=tr0(k.slice(0,-FIN.length),s);return x==null?x:x+FIN},C=[];const met=(a,b,x)=>C.push([a,b,x]);
 const texte=(a,b)=>{const s=h.slice(a,b);if(!lettre(s))return;const liens=[],k=norme(s.replace(/<a\s[^>]*>/g,m=>{liens.push(m);return'<a>'}));let x=tr(k,'texte');if(x==null)return;let i=0;x=x.replace(/<a>/g,()=>liens[i++]??'<a>');met(a,b,/^\s*/.exec(s)[0]+x+/\s*$/.exec(s)[0])};
 const va=n=>{if(n.t==='script'||n.t==='style'||n.t==='svg')return;
  if(n.e.some(mw)&&n.e.every(x=>mw(x)||x.t==='br'||!x.t)){const k=norme(h.slice(n.ia,n.ib).replace(/<\/?span[^>]*>/g,'')),x=tr(k,'texte');if(x!=null)met(n.ia,n.ib,(/[\u0600-\u06ff]/.test(x)?x.replace(/([A-Za-zÀ-ÿ0-9.+%]) (?=[A-Za-zÀ-ÿ0-9])/g,'$1\u0001'):x).split(' ').map(m=>m==='<br>'?m:`<span class="mw">${m.replaceAll('\u0001',' ')}</span>`).join(' '));return}
  if(n.t!=='#'&&n.e.some(x=>!x.t)&&n.e.every(simple))return texte(n.e[0].a,n.e.at(-1).b);
  for(const x of n.e)x.t?va(x):texte(x.a,x.b)};
 va(arbre(h));
 C.sort((a,b)=>a[0]-b[0]);let o='',p=0;for(const[a,b,x]of C){o+=h.slice(p,a)+x;p=b}o+=h.slice(p);
 return o.replace(/<(?!\/|!)[^>]*>/g,g=>{g=g.replace(ATT,(m,n,v)=>{if(!lettre(v))return m;const x=tr(norme(v),'attribut');return x==null?m:` ${n}="${x.replace(/<[^>]*>/g,' ').replace(/"/g,'&quot;')}"`});if(/^<meta/.test(g)&&/(name="description"|property="og:(title|description)")/.test(g))g=g.replace(/content="([^"]*)"/,(m,v)=>{const x=tr(norme(v),'attribut');return x==null?m:`content="${x.replace(/"/g,'&quot;')}"`});return g})}
/* Traduit une phrase : texte exact, puis modèles à trous. Sert à la fabrication des pages et, tel quel, dans app.js (fonction sans dépendance). */
export const Traducteur=D=>{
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
 return T};

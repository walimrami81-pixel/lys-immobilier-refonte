// Fabrique /en/, /nl/ et /ma/ à partir des pages françaises déjà écrites dans site/.
// Rien n'est recopié à la main : un texte français sans traduction est signalé, et reste en français.
import fs from'node:fs';import path from'node:path';import{createHash}from'node:crypto';
import{parcourt,norme,Traducteur}from'./moteur.mjs';import{scripts}from'./scripts.mjs';import{projets}from'../projets.mjs';import{journal}from'../journal.mjs';
const ICI=import.meta.dirname,lis=n=>JSON.parse(fs.readFileSync(path.join(ICI,n),'utf8'));
export const FIXE=new Set([...projets.map(p=>p.nom),'Lys Immobilier','Instagram','Facebook','WhatsApp','Google','Français','English','Nederlands','@lys.immobilier','R+3','R+4']);
const fixe=k=>FIXE.has(k)||k.length<2||/^\S+@\S+$/.test(k);
const OG={fr:'fr_MA',en:'en_GB',nl:'nl_NL',ma:'ar_MA'},H={fr:'fr',en:'en',nl:'nl',ma:'ar-MA'},PV={en:['; ',', ',' and '],nl:['; ',', ',' en '],ma:['؛ ','، ',' و ']};
/* En arabe on lit vers la gauche : les flèches se retournent */
const MIR=[['M1 12h33M26.500 4.500L34 12l-7.500 7.500','M35 12H2M9.500 4.500L2 12l7.500 7.500'],['M5 12h14M13 6l6 6-6 6','M19 12H5M11 6l-6 6 6 6']];
const miroir=s=>s.replace(new RegExp(MIR.flat().map(x=>x.replace(/[.+]/g,'\\$&')).join('|'),'g'),m=>{const p=MIR.find(x=>x.includes(m));return p[0]===m?p[1]:p[0]});
/* Corrections relues à l'écran, appliquées par-dessus les dictionnaires */
const RETOUCHES=fs.existsSync(path.join(ICI,'retouches.json'))?lis('retouches.json'):{};
export async function ecrit({OUT,SITE,LANG,DRAP,pages}){
 const ok=['en','nl','ma'].filter(l=>fs.existsSync(path.join(ICI,l+'.json'))),f=n=>path.join(OUT,n),pg=new Set(pages),sign=s=>createHash('sha256').update(s).digest('hex').slice(0,10);
 const source=Object.fromEntries(pages.map(c=>[c,fs.readFileSync(f(c+'index.html'),'utf8')]));
 const alt=c=>['fr',...ok].map(l=>`<link rel="alternate" hreflang="${H[l]}" href="${SITE}${l==='fr'?'':l+'/'}${c}">`).join('')+`<link rel="alternate" hreflang="x-default" href="${SITE}${c}">`;
 for(const l of['en','nl','ma'])fs.rmSync(f(l),{recursive:true,force:true});
 let rtl='';
 if(ok.includes('ma')){const rtlcss=(await import('rtlcss')).default;let c=rtlcss.process(fs.readFileSync(f('style.css'),'utf8'));
  fs.mkdirSync(f('fonts'),{recursive:true});for(const n of fs.readdirSync(path.join(ICI,'polices')))fs.copyFileSync(path.join(ICI,'polices',n),f('fonts/'+n));
  const U='unicode-range:U+0600-06FF,U+0750-077F,U+08A0-08FF,U+FB50-FDFF,U+FE70-FEFF,U+200C-200E,U+2010-2011',face=(n,w,p,t)=>`@font-face{font-family:${n};src:url(fonts/plex-arabe-${p}.woff2) format("woff2");font-weight:${w};font-display:swap;size-adjust:${t};${U}}`;
  c=c+face('Erode',300,300,'90%')+face('Switzer',400,400,'98%')+face('Switzer',500,500,'98%')+fs.readFileSync(path.join(ICI,'droite-a-gauche.css'),'utf8').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\n\s*/g,'');rtl='style-ma.css';fs.writeFileSync(f(rtl),c);rtl+='?v='+sign(c)}
 else fs.rmSync(f('style-ma.css'),{force:true});
 let plan='';
 for(const l of ok){const D=lis(l+'.json'),manque=new Set(),M=new Map(Object.entries({...D,...RETOUCHES[l]}));
  const mot=k=>{const x=M.get(k);if(x!=null)return x;if(!fixe(k))manque.add(k)};
  const[pv,v,et]=PV[l],dic={rtl:l==='ma'?1:0,pv,v,et,d:{},p:[]};
  for(const k of scripts){const x=mot(k);if(x==null)continue;if(/\{\d\}/.test(k))dic.p.push([k,x]);else dic.d[k]=x}
  /* Libellés que le script relit dans la page (filtres, demandes) */
  for(const k of['Une visite','Les prix et les plans','Suivre mon dossier',"Acheter de l'étranger",'Appartements','Villas','Terrains','Commerces','Marrakech','Dar Bouazza','Bouskoura','Berrechid','Casablanca']){const x=M.get(k);if(x!=null)dic.d[k]=x}
  /* Le plus précis d'abord : le plus de texte fixe */
  dic.p.sort((a,b)=>b[0].replace(/\{\d\}/g,'').length-a[0].replace(/\{\d\}/g,'').length);
  const T=Traducteur(dic),J=`window.lysL=${JSON.stringify(dic)};`;fs.mkdirSync(f(l),{recursive:true});fs.writeFileSync(f(l+'/langue.js'),J);
  const tr=k=>{const x=mot(k);return x==null||l!=='ma'?x:T(x)===x?x.replace(/(?<![\d\u2066])[+]?\d+(?:[ \u00a0.:,/–-]{1,3}\d+)+/g,m=>'\u2066'+m+'\u2069'):x};
  const cherche=new Map();
  for(const p of projets)cherche.set('data-nom="'+p.nom+'"',[p.nom,...[p.ville,p.lieu,p.nature,p.phrase,p.autour||'',...p.plus,...p.temps.flat()].filter(Boolean).map(x=>{const t=M.get(norme(x));return t??T(norme(x),1)})].join(' '));
  for(const c of pages){let h=source[c];const monte='../'.repeat(c.split('/').length-1)||'./',haut='../'.repeat(c.split('/').length);
   /* 1. Menu des langues : liens posés avant la réécriture des adresses */
   h=h.replace(/(<a data-lang="(\w+)"[^>]*href=")[^"]*"/g,(m,a,k)=>`${a}§${k==='fr'?haut:haut+k+'/'}${c}"`).replace(/<!--LG-->[\s\S]*?<!--\/LG-->/,`<!--LG--><svg class="dr" viewBox="0 0 24 18" aria-hidden="true">${DRAP[l]}</svg><!--/LG-->`).replace(`data-lang="${l}"`,`data-lang="${l}" aria-current="true"`);
   /* 2. Textes */
   h=parcourt(h,tr);
   /* 3. Recherche : mots de la langue, le français reste compris */
   h=h.replace(/<[a-z]+[^>]*data-mots="([^"]*)"[^>]*>/g,(m,x)=>{let plus='';const n=/data-nom="[^"]*"/.exec(m);if(n)plus=cherche.get(n[0])||'';else{const a=journal.find(a=>norme(x.replace(/&#39;/g,"'")).startsWith(norme(a.titre).toLowerCase()));if(a)plus=[a.titre,a.chapo,a.cat].map(y=>M.get(norme(y))||'').join(' ');else manque.add('data-mots : '+x.slice(0,60))}return m.replace(x,()=>x+' '+plus.replace(/<[^>]*>/g,' ').toLowerCase().replace(/"/g,'&quot;'))});
   /* 4. Données pour les moteurs */
   h=h.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,(m,a,j,z)=>{const va=o=>{for(const k in o){if(typeof o[k]==='object')va(o[k]);else if(['headline','description','text','name'].includes(k)&&typeof o[k]==='string'){const b=norme(o[k]),x=M.get(b);if(x!=null)o[k]=x.replace(/<[^>]*>/g,'')}else if(k==='inLanguage')o[k]=H[l];else if(k==='item'&&typeof o[k]==='string'&&o[k].startsWith(SITE))o[k]=SITE+l+'/'+o[k].slice(SITE.length);if(o[k]==='Accueil')o[k]={en:'Home',nl:'Home',ma:'الرئيسية'}[l]}return o};return a+JSON.stringify(va(JSON.parse(j))).replace(/</g,'\\u003c')+z});
   /* 5. Adresses : les pages restent dans la langue, images et fichiers viennent de la racine */
   h=h.replace(/(["\s,(])((?:\.\.?\/)+)([^"'\s,)<]*)/g,(m,a,r,x)=>{if(r==='./'&&a===' '&&!/^(img|video|docs|fonts)\//.test(x))return m;const p=x.replace(/[?#].*$/,'');return a+(pg.has(p)||p===''?(r+x):(haut+x))}).replaceAll('§','');
   h=h.replace(/data-r="[^"]*"/,`data-r="${monte}"`).replace(/data-i="[^"]*"/,`data-i="${haut}img/"`);
   h=h.replace('<html lang="fr">',`<html lang="${H[l]}"${l==='ma'?' dir="rtl"':''}>`).replace(/(<link rel="canonical" href=")[^"]*"/,`$1${SITE}${l}/${c}"`).replace('content="fr_MA"',`content="${OG[l]}"`).replace('<link rel="icon"',alt(c)+'<link rel="icon"');
   h=h.replace(/<script src="([^"]*)app\.js/,`<script src="${haut}${l}/langue.js?v=${sign(J)}"></script>$&`);
   h=h.replace(/>(\d+)(?:\s|&nbsp;)%</g,'>$1%<');
   if(l!=='ma'){const sep=l==='en'?',':'.';h=h.replace(/>(\+?\d{1,3})[ \u00a0\u202f](\d{3})</g,`>$1${sep}$2<`);if(l==='en')h=h.replace('>5,0','>5.0')}
   /* Arabe : chiffres, noms et adresses en lettres latines gardent leur ordre de lecture */
   if(l==='ma')h=h.replace(/(<(?:script|style|title)[\s\S]*?<\/(?:script|style|title)>)|>([^<]+)</g,(m,a,t)=>{if(a||!t.trim()||/^\s*\u2066[^\u2069]*\u2069\s*$/.test(t))return m;const[,x,y,z]=/^(\s*)([\s\S]*?)(\s*)$/.exec(t);if(!/[\u0600-\u06ff]/.test(y))return/^(&\w+;|[^\w&]+|\w+)$/.test(y)?m:`>${x}\u2066${y}\u2069${z}<`;return'>'+x+y.split(/(\u2066[^\u2069]*\u2069|&\w+;|&#\d+;)/).map((v,i)=>i%2?v:v.replace(/[A-Z][a-zé]+ [A-Z]\.(?!\w)|[A-Za-zÀ-ÿ][\wÀ-ÿ'.-]*(?: [A-Za-zÀ-ÿ][\wÀ-ÿ'.-]*)*(?=[:،,.] ?\d| \d)|\d+(?:[.,]\d+)?[ \u00a0]?%/g,n=>'\u2066'+n.replace(/\s+%/,'%')+'\u2069').replace(/(\d) أيام على (\d)/g,'$1\u00a0أيام\u00a0على\u00a0$2').replace(/على (\d)/g,'على\u00a0$1')).join('')+z+'<'});
   if(l==='ma')h=h.replace(/<(h\d|p|b|a|span|strong|li|small)((?:\s[^>]*)?)>(\u2066?[^<\u0600-\u06ff]*[A-Za-z]{2}[^<\u0600-\u06ff]*)<\/\1>/g,'<$1 data-la$2>$3</$1>');
   if(l==='ma')h=h.replace(/<(h[1-4])([^>]*)>([^\u0600-\u06ff]*?<br>[^\u0600-\u06ff]*?)<\/\1>/g,(m,b,a,t)=>/[A-Za-z]{2}/.test(t.replace(/<[^>]*>/g,''))?`<${b}${a}><bdi dir="ltr">${t.replace(/[\u2066\u2069]/g,'')}</bdi></${b}>`:m);
   h=h.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,(m,a,t,z)=>a+t.replace(/[\u2066\u2069]/g,'')+z);
   if(l==='ma'){h=miroir(h).replace(/style\.css\?v=\w+/,rtl).replace(/<link rel="preload" href="[^"]*fonts\/[^>]*>/g,'').replace('<link rel="stylesheet"',`<link rel="preload" href="${haut}fonts/plex-arabe-300.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="${haut}fonts/plex-arabe-400.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet"`)}
   fs.mkdirSync(f(l+'/'+c),{recursive:true});fs.writeFileSync(f(l+'/'+c+'index.html'),h);plan+=`<url><loc>${SITE}${l}/${c}</loc></url>`}
  console.log(l,pages.length+' pages',manque.size?`, ${manque.size} textes sans traduction`:', tout est traduit');for(const k of[...manque].slice(0,15))console.log('   ·',k.slice(0,140));
  fs.writeFileSync(path.join(ICI,'manque-'+l+'.json'),JSON.stringify([...manque],null,1));if(!manque.size)fs.rmSync(path.join(ICI,'manque-'+l+'.json'))}
 for(const c of pages)fs.writeFileSync(f(c+'index.html'),source[c].replace('<link rel="icon"',alt(c)+'<link rel="icon"').replace('data-lang="fr"','data-lang="fr" aria-current="true"').replace(/<li><a data-lang="(\w+)"[\s\S]*?<\/li>/g,(m,k)=>k==='fr'||ok.includes(k)?m:''));
 fs.writeFileSync(f('sitemap.xml'),fs.readFileSync(f('sitemap.xml'),'utf8').replace('</urlset>',plan+'</urlset>'));
}

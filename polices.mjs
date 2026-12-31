// Récupère Erode et Switzer chez leur éditeur (Fontshare) au moment de la mise en ligne.
// La licence permet de les héberger avec le site, pas de les déposer dans un dépôt public.
import{mkdir,writeFile}from'node:fs/promises';
const besoin={'erode-300':0,'switzer-400':0,'switzer-500':0};
const css=await(await fetch('https://api.fontshare.com/v2/css?f[]=erode@300&f[]=switzer@400,500&display=swap')).text();
await mkdir('public/fonts',{recursive:true});
for(const b of css.match(/@font-face\s*{[^}]*}/g)||[]){
  const f=/font-family:\s*['"]?([A-Za-z]+)/.exec(b)?.[1].toLowerCase(),g=/font-weight:\s*(\d+)/.exec(b)?.[1],u=/url\(['"]?([^'")]+\.woff2)/.exec(b)?.[1],n=`${f}-${g}`;
  if(!(n in besoin)||!u||/italic/.test(b))continue;
  const r=await fetch(u.startsWith('//')?'https:'+u:u);if(!r.ok)throw new Error(`${n} : ${r.status}`);
  const d=Buffer.from(await r.arrayBuffer());if(d.toString('latin1',0,4)!=='wOF2')throw new Error(`${n} : fichier inattendu`);
  await writeFile(`public/fonts/${n}.woff2`,d);besoin[n]=d.length;
}
console.log('Polices',besoin);
if(Object.values(besoin).some(x=>!x))throw new Error('Police manquante. Réponse reçue : '+css.slice(0,600));

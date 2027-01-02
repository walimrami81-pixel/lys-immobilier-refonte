// node importe.mjs <dossier> : range les traductions numérotées (id, texte) sous leur texte français
import fs from'node:fs';const d=process.argv[2],F=JSON.parse(fs.readFileSync(d+'/fr.json'));
for(const l of['en','nl','ma'])if(fs.existsSync(`${d}/${l}.json`)){const T=new Map(JSON.parse(fs.readFileSync(`${d}/${l}.json`))),o={};for(const[i,,k]of F)if(T.get(i))o[k]=T.get(i);fs.writeFileSync(`${import.meta.dirname}/${l}.json`,JSON.stringify(o,null,1));console.log(l,Object.keys(o).length)}

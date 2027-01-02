// node src/langues/extrait.mjs : liste des textes français des pages (src/langues/fr.json)
import fs from'node:fs';import path from'node:path';import{parcourt}from'./moteur.mjs';import{scripts}from'./scripts.mjs';import{projets}from'../projets.mjs';
const S=path.resolve(import.meta.dirname,'../../site'),M=new Map();
const va=d=>{for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,f.name);if(f.isDirectory()){if(d!==S||!['en','nl','ma'].includes(f.name))va(p)}else if(f.name==='index.html'){const q=path.relative(S,p).replace('/index.html','').slice(0,40);parcourt(fs.readFileSync(p,'utf8'),k=>{if(!M.has(k))M.set(k,q);return null})}}};
va(S);for(const k of scripts)if(!M.has(k))M.set(k,'assistant');
/* Noms propres et codes : ils ne changent pas */
const FIXE=new Set([...projets.map(p=>p.nom),'Lys Immobilier','Instagram','Facebook','WhatsApp','Google','Français','English','Nederlands','@lys.immobilier','R+3','R+4']);for(const k of[...M.keys()])if(FIXE.has(k)||k.length<2||/^\S+@\S+$/.test(k))M.delete(k);
fs.writeFileSync(path.join(import.meta.dirname,'fr.json'),JSON.stringify([...M].map(([k,p],i)=>[i,p,k]),null,0).replace(/\],\[/g,'],\n['));console.log(M.size,'textes',[...M.keys()].join('').length,'caractères');

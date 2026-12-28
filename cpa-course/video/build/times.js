/* node times.js <folder with the narrate.py output> : writes video/times.js and copies the sound files next to it. */
const fs=require('fs'),path=require('path'),src=process.argv[2],to=path.join(__dirname,'..'),o={};
for(const f of fs.readdirSync(src).filter(f=>f.endsWith('.json'))){const id=f.slice(0,-5),mp3=path.join(src,id+'.mp3');if(!fs.existsSync(mp3))continue;o[id]=JSON.parse(fs.readFileSync(path.join(src,f)));fs.copyFileSync(mp3,path.join(to,id+'.mp3'))}
fs.writeFileSync(path.join(to,'times.js'),'/* Made by video/build/times.js. Do not edit by hand. */\nconst VTIMES={\n'+Object.keys(o).sort().map(k=>`"${k}":${JSON.stringify(o[k])}`).join(',\n')+'\n};\nif(typeof module!=="undefined")globalThis.VTIMES=VTIMES;\n');
console.log(Object.keys(o).length+' videos');

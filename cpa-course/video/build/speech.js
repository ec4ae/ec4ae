/* Turns the written narration into words the voice model reads correctly. Usage: node speech.js > segments.json */
const path=require('path'),root=path.join(__dirname,'../..');
const{hash}=require(path.join(root,'js/core.js'));for(const s of['far','aud','reg','bar','isc','tcp']){require(path.join(root,'video',s+'.js'));for(const d of['deep','plus','exam','max','intro']){const f=path.join(root,'video',d,s+'.js');if(require('fs').existsSync(f))require(f)}}
const ones='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '),tens='_ _ twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
const two=n=>n<20?ones[n]:tens[Math.floor(n/10)]+(n%10?'-'+ones[n%10]:'');
const num=n=>n<100?two(n):n<1000?two(Math.floor(n/100))+' hundred'+(n%100?' '+two(n%100):''):n<1e6?num(Math.floor(n/1000))+' thousand'+(n%1000?' '+num(n%1000):''):num(Math.floor(n/1e6))+' million'+(n%1e6?' '+num(n%1e6):'');
const dec=s=>{const[a,b]=s.replace(/,/g,'').split('.');return num(+a)+(b?' point '+[...b].map(d=>ones[+d]).join(' '):'')};
const year=n=>n>=2010?'twenty '+two(n%100):n>=2000?'two thousand'+(n%100?' '+two(n%100):''):two(Math.floor(n/100))+' '+(n%100?two(n%100):'hundred');
const code=n=>n>=1000?two(Math.floor(n/100))+' '+(n%100<10?'oh '+ones[n%100]:two(n%100)):n>=100?ones[Math.floor(n/100)]+' '+(n%100===0?'hundred':n%100<10?'oh '+ones[n%100]:two(n%100)):two(n);
const OR='zeroth first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth'.split(' '),ord=n=>n<=20?OR[n]:n===30?'thirtieth':tens[Math.floor(n/10)]+'-'+OR[n%10];
const WORDS={'GAAP':'gap','CECL':'see-sull','FASB':'fazz-bee','GILTI':'guilty','NCTI':'N C T I','FDII':'F D I I','FDDEI':'F D D E I','COSO':'co-so','COBIT':'co-bit','NIST':'nist','HIPAA':'hippa','CRIME':'crime','CAPE':'cape','ARC':'ark','STOPP':'stop','PaaS':'pass','DuPont':'doo-pont','A I':'A I','O C I':'O C I','OCI':'O C I','ERP':'E R P','DNI':'D N I','MACRS':'makers','UCC':'U C C','LLC':'L L C','SEC':'S E C','PCAOB':'P C A O B','AICPA':'A I C P A','AGI':'A G I','IRS':'I R S','RPO':'R P O','RTO':'R T O','GDPR':'G D P R','PCI':'P C I','SQL':'sequel','SOC':'sock','CIS':'C I S','LIFO':'lie-foe','FIFO':'fie-foe','PIN':'pin','AUD':'A U D','FAR':'far','REG':'reg','BAR':'bar','US':'U S','ISC':'I S C'};
function speech(t){
 return t.replace(/\*\*/g,'')
  .replace(/\b(\d{1,2}):(\d\d)\b/g,(_,h,m)=>num(+h)+(+m?' '+num(+m):' o\'clock')).replace(/form 8-K/g,'form eight K').replace(/[Ff]orm (\d{3,4})/g,(_,n)=>'form '+code(+n)).replace(/Circular 230/g,'Circular two-thirty')
  .replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December) (\d{1,2})\b/g,(_,m,d)=>m+' '+ord(+d))
  .replace(/[Ss]ection (\d{3,4})/g,(_,n)=>'section '+code(+n)).replace(/\b(Unlike) 179\b/g,'$1 one seventy-nine')
  .replace(/\$?([\d,.]*\d) million( dollars)?/g,(m,a,b)=>dec(a)+' million'+(m[0]==='$'||b?' dollars':''))
  .replace(/\$(\d+)\.(\d\d)\b/g,(_,a,b)=>num(+a)+(+a===1?' dollar':' dollars')+' and '+num(+b)+' cents')
  .replace(/\$([\d,]*\d)( [a-z]+ fine| hotel| gift| loan| tuition| million| deduction| credit| bond| loss| fine| machine)/g,(_,a,b)=>dec(a)+' dollar'+b)
  .replace(/\$([\d,]*\d)/g,(_,a)=>{const n=+a.replace(/,/g,'');return num(n)+(n===1?' dollar':' dollars')})
  .replace(/([\d,.]*\d)%/g,(_,a)=>dec(a)+' percent')
  .replace(/\b(19|20)(\d\d)\b(?! (dollars|units))/g,(m)=>year(+m))
  .replace(/\d[\d,]*(\.\d+)?/g,m=>dec(m.replace(/,$/,''))+(m.endsWith(',')?',':''))
  .replace(/\bR and D\b/g,'R and D').replace(/net CFC tested/g,'net C F C tested').replace(/\bF O B\b/g,'F O B').replace(/\bE P S\b/g,'E P S')
  .replace(/\b[A-Za-z][A-Za-z]+\b/g,w=>WORDS[w]??w);
}
module.exports={speech,COURSE};
if(require.main===module)console.log(JSON.stringify(Object.values(COURSE.videos).map(v=>({id:v.id,ends:v.scenes.slice(1).map(s=>s.at-1),key:hash('pace 2|'+v.seg.map(s=>s.say||'~').join('|')),seg:v.seg.map(s=>s.pause?{pause:s.pause}:{say:s.say,tts:speech(s.say)})}))));

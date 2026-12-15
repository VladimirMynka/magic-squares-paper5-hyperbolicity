const fs=require("fs"),assert=require('node:assert/strict')
const ar=(n,f)=>Array.from({length:n},(_,i)=>f(i))
let text='',ind=[]
for(let [n,[id,idx]] of [['full-10',0],['full11',0],['full-11',0],['full-11',1],['full-11',2]].entries()){
let {columns}=JSON.parse(fs.readFileSync(id+'.json')),v=JSON.parse(fs.readFileSync(id+'v'+idx)).map(BigInt)
const e=+id.at(-1),s=id.includes('-')?-1n:1n
let A=ar(25,()=>ar(45,()=>Array(45).fill(0n)))
columns.forEach(([k,i,j],w)=>{A[k][j][i]=v[w];if(k!=12||i!=j)A[24-k][i][j]=v[w]*s})
let b=2n**383n
let Q=A.map((rows,k)=>rows.slice(0,43).map((a,j)=>{
 if(!a.some(c=>c))return '0'
 let ax=12-(k>>1),ay=12-((24-k)>>1),x=Math.min(Math.floor((144-3*k)/2)-3*ax,78-3*ax-3*ay-j)
 assert(j<=Math.floor((72+3*k)/2)-3*ay)
 let h=a.reduceRight((x0,c,i)=>{assert(c>=-b&&c<b)
 if(i>x||i%2!=((e+k+j)%2)){assert(!c);return x0}
 return (x0<<384n)+c+b
 },0n)
 return '0x'+h.toString(16)
}))
ind.push([14-e,16-e,18-e].map(j=>[A[0][j][0],A[24][0][j]]))
text+='def v'+n+' : List (List Nat) := [\n'+Q.map(a=>'['+a.join(',\n')+']').join(',\n')+']\n'
}
fs.writeFileSync('gdata',text)
console.log(ind.map(a=>a.map(x=>x.map(y=>Number(y%101n)))))
const src=fs.readFileSync(process.argv[2],"utf8")
const chunks=text.trim().split(/\n(?=def v\d )/)
assert.equal(chunks.length,5)
for(let chunk of chunks)assert(src.includes(chunk))

const fs=require("fs"),assert=require('node:assert/strict')
const ar=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const id='edge10',b=2n**(BigInt(process.argv[2])-1n),bits=BigInt(process.argv[2])
const ax=k=>12-((k+1)>>1), low=k=>Math.max(2,12-(k>>1))
let text='',rows=[]
for(let idx of [0,1]){
let {columns}=JSON.parse(fs.readFileSync(id+'.json')),v=JSON.parse(fs.readFileSync(id+'v'+idx)).map(BigInt)
let A=ar(25,()=>ar(45,()=>Array(45).fill(0n)))
columns.forEach(([k,i,j],w)=>{i-=low(k);j-=low(24-k);assert(i>=0&&j>=0&&i<43&&j<43);A[k][j][i]=v[w];if(k!=12||i!=j)A[24-k][i][j]=v[w]})
let Q=A.map((a0,k)=>a0.slice(0,43).map((a,j)=>{
 if(!a.some(c=>c))return '0'
 let x0=2*ax(k)+low(k),y0=2*ax(24-k)+low(24-k)
 let x=Math.min(Math.floor((142-3*k)/2)-x0,82-x0-y0-j)
 assert(j<=Math.floor((70+3*k)/2)-y0)
 let h=a.reduceRight((u,c,i)=>{assert(c>=-b&&c<b)
 if(i>x||i%2!=((x0+y0+j)%2)){assert(!c);return u}
 return (u<<bits)+c+b
 },0n)
 return '0x'+h.toString(16)
}))
rows.push(v)
text+='def v'+idx+' : List (List Nat) := [\n'+Q.map(a=>'['+a.join(',\n')+']').join(',\n')+']\n'
}
fs.writeFileSync('cdata',text)
const {columns}=JSON.parse(fs.readFileSync(id+'.json'))
let [u,v]=rows,k=u.findIndex(x=>x!=0n),h=v.findIndex((x,l)=>x*u[k]!=u[l]*v[k])
for(let i of [k,h])console.log(i,columns[i],u[i]%101n,v[i]%101n)
const src=fs.readFileSync(process.argv[3],"utf8")
const chunks=text.trim().split(/\n(?=def v\d )/)
assert.equal(chunks.length,2)
for(let chunk of chunks)assert(src.includes(chunk))

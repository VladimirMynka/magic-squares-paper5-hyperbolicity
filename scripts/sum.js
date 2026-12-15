const assert=require("node:assert/strict")
const triples=[7,56,73,84,146,273,292,448]
const denom=2400
const pos=denom/(100*12),neg=pos+denom/(20*8)
assert.deepEqual([pos,neg],[2,17])
for(const [T,n,d] of [[383,26,15],[510,26,25],[495,64,75]]){
 let units=0
 for(let i=1;i<=256;i*=2)if(i&T){
   let t=triples.filter(w=>(w&T)==w&&(w&i)).length
   assert(t>=1&&t<=3)
   let k=5-2*t
   units+=k>=0?k*pos:-k*neg
 }
 assert.equal(64*units*d,denom*n)
}
assert.equal(16*15,6*(26+14))

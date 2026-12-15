const assert=require("node:assert/strict")
const k=(mask,e)=>Array.from({length:9},(_,i)=>{
 const u=Math.floor(i/3)-1,v=i%3-1
 return Number(Boolean(mask&(1<<i)) && u*u+e*u*v+v*v!==1)
}).reduce((a,b)=>a+b)
const masks=[511,383,510,495]
const pairs=masks.map(m=>[k(m,1),k(m,-1)])
assert.deepEqual(pairs,[[3,3],[3,3],[2,3],[2,2]])
assert.deepEqual(pairs.map(p=>p.map(t=>1+2**(t-1)*(t-2))),
                 [[5,5],[5,5],[1,5],[1,1]])
assert.deepEqual([8,9].map(n=>1+n*2**(n-1)),[1025,2305])
const cost=4*2*8**2+5*2*12**2+18**2+6**2
const budget=2*(78-4*4)*24-cost
assert.equal(budget,664)
assert.equal(budget*24,8*1992)
assert.equal(1992*2,3984)

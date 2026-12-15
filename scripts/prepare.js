const fs=require("fs")
const src=fs.readFileSync(process.argv[2],"utf8")
const perms=JSON.parse(src.match(/def permutations : List \(List Nat\) := (.*)/)[1])
const reps=JSON.parse(src.match(/def reps : List Nat := (.*)/)[1])
const canonical=(x,T)=>perms.every(p=>{
 const act=y=>p.reduce((s,j,i)=>s+((y>>i)&1)*j,0)
 return act(T)!=T||act(x)>=x
})
const assert=require('node:assert/strict')
const todo=[]
for(let T of [511,383,510,495]){
let ids=Array.from({length:9},(_,i)=>1<<i).filter(i=>T&i)
let ts=[7,56,73,84,146,273,292,448].filter(t=>(t&T)==t)
let ds=ids.map(i=>ids.filter(j=>i!=j&&!ts.some(t=>j&t&&i&t)))
for(let m of (T==511?[12,16,24]:Array.from({length:13},(_,j)=>j+12))){
let count=0
for(let r=0;r<=T;r++){
if(T==511 ? (!reps.includes(r)) : (r&T)!=r||!canonical(r,T))continue
let h=[],q=[],d
for(let i of ids)h[i]=m-((m+!!(r&i))%2)
for(let t of ts)q[t]=0
let sum=(a,f)=>a.reduce((s,i)=>s+f(i),0)
while((d=sum(ids,i=>h[i])/2)>=2*m&&d%1==0){
let b=d-2*m, H=t=>sum(ids,i=>i&t?h[i]:0)-m
for(let t of ts)q[t]=Math.max(q[t],Math.ceil((H(t)-2*b)/3))
let M=m-sum(ts,t=>q[t]);if(M<0)break
let a=i=>Math.max(0,h[i]-sum(ts,t=>i&t?q[t]:0))
let cut=ids.filter(i=>Array.from({length:Math.max(0,M-a(i)+1)},(_,s)=>s+a(i)).every(k=>sum(ts,t=>i&t?Math.max(0,Math.ceil(2*(H(t)-3*q[t])/5)):0)+sum(ds[ids.indexOf(i)],j=>Math.max(0,Math.ceil((k+a(j)-M)/2)))>b+k))
if(!cut.length){todo.push([m,r,Array.from({length:9},(_,j)=>h[1<<j]||0),T]);count++;break}
for(let i of cut)h[i]-=2
}
}
}}
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)),sum=A=>A.reduce((x,y)=>x+y,0)
const ts=[7,56,73,84,146,273,292,448],I=seq(9,i=>1<<i)
let T=[]
for(let i of I)for(let j of I)for(let k of I)if(i<j&&j<k){
 let L=[i,j,k],P=L.map(a=>ts.find(t=>(t&(i+j+k-a))==i+j+k-a))
 if(P.every(t=>t)&&P[0]!=P[1])T.push([L,P])
}
function base(m,h,L,P){
let b=sum(I.map(i=>h[i]))/2-2*m
let H=P.map(t=>sum(I.filter(i=>i&t).map(i=>h[i]))-m)
let B=[]
for(let x=-m;x<=b;x++)for(let y=-m;y<=b;y++){
 let w=[x,y,b-m-x-y]
 let A=w.map((a,i)=>Math.max(0,a,h[L[i]]-m-a,H[i]-2*b+3*a))
 let d=b-sum(A)
 if(d>=0)B.push({w,A,d})
}
return B
}
const cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d], dot=(a,b)=>sum(a.map((x,i)=>x*b[i]))
let grid=i=>[1,(Math.log2(i)/3|0)-1,Math.log2(i)%3-1]
let tp=t=>cross(...I.filter(i=>i&t).map(grid))
for(const [m,r,c,mask] of todo){
 const h=Object.fromEntries(I.map((i,j)=>[i,c[j]]))
 const [n,L]=T.map(([L,P])=>[sum(base(m,h,L,P).map(o=>o.d+1)),L]).sort((a,b)=>a[0]-b[0])[0]
const P=T.find(([l])=>l+''==L+'')[1]
const H=t=>sum(I.filter(i=>i&t).map(i=>h[i]))-m
let basis=base(m,h,L,P).flatMap(({w,A,d})=>seq(d+1,j=>{let a=[A[0]+j,A[1]+d-j,A[2]];return a.concat(a.map((v,i)=>v-w[i]))}))
let cost=I.filter(i=>!L.includes(i)).map(i=>[i,h[i]]).concat(ts.filter(t=>!P.includes(t)).map(t=>[t,H(t)])).filter(([i,k])=>k>0)
const W=L.map(grid),dual=W.map((_,i)=>cross(W[(i+1)%3],W[(i+2)%3]))
assert(dot(W[0],dual[0])%101!=0)
assert(c.every(v=>v>=0))
let header=[m,r,n,cost.length,...W.flat(),...dual.flat()]
let data=cost.map(([i,k])=>[k,+I.includes(i),...I.includes(i)?grid(i):tp(i)])
fs.writeFileSync('g'+mask+'_'+m+'_'+r,[header,...data,...basis].map(a=>a.join(' ')).join('\n')+'\n')
console.log("g"+mask+"_"+m+"_"+r,mask!=511?0:m==24?({0:14,325:2}[r]||0):r==0?1:0)
}

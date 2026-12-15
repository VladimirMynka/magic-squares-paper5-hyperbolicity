const fs=require('fs'), assert=require('node:assert/strict')
const src=fs.readFileSync("OpenProblems/Wave4_L_Hyperbolicity.lean","utf8")
const reps=JSON.parse(src.match(/def reps : List Nat := (.*)/)[1])
const todo=[]
for(let T of [511]){
let ids=Array.from({length:9},(_,i)=>1<<i).filter(i=>T&i)
let ts=[7,56,73,84,146,273,292,448].filter(t=>(t&T)==t)
let ds=ids.map(i=>ids.filter(j=>i!=j&&!ts.some(t=>j&t&&i&t)))
for(let m=1;m<=8;m++){
let count=0
for(let r of reps){
if((r&T)!=r)continue
let h=[],q=[],d
for(let i of ids)h[i]=m-((m+!!(r&i))%2)
for(let t of ts)q[t]=0
let sum=(a,f)=>a.reduce((s,i)=>s+f(i),0)
while((d=sum(ids,i=>h[i])/2)>=2*m&&d%1==0){
let b=d-2*m, H=t=>sum(ids,i=>i&t?h[i]:0)-m
for(let t of ts)q[t]=Math.max(q[t],Math.ceil((H(t)-2*b)/3))
let M=m-sum(ts,t=>q[t]);if(M<0)break
let a=i=>Math.max(0,h[i]-sum(ts,t=>i&t?q[t]:0))
let cut=ids.filter(i=>Array.from({length:Math.max(0,M-a(i)+1)},(_,s)=>s+a(i)).every(k=>sum(ts,t=>i&t?Math.max(0,Math.ceil(3*(H(t)-3*q[t])/8)):0)+sum(ds[ids.indexOf(i)],j=>Math.max(0,Math.ceil((k+a(j)-M)/2)))>b+k))
if(!cut.length){todo.push([m,r,ids.map(i=>h[i])]);count++;break}
for(let i of cut)h[i]-=2
}
}
if(m!=7)assert.equal(count,[0,0,0,4,13,38,0,51][m-1]);else console.log("seven",count)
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
function solve(m,c,L,prime){
const h=Object.fromEntries(I.map((i,j)=>[i,c[j]])), P=T.find(([l])=>l+''==L+'')[1]
const H=t=>sum(I.filter(i=>i&t).map(i=>h[i]))-m
let basis=base(m,h,L,P).flatMap(({w,A,d})=>seq(d+1,j=>{let a=[A[0]+j,A[1]+d-j,A[2]];return a.concat(a.map((v,i)=>v-w[i]))}))
const n=basis.length,p=prime,mod=x=>(x%p+p)%p
let rank=0,rows=[],inv=[],nodes=[],piv=[]
for(let i=1;i<p;i++){let r=1,s=i;for(let u=p-2;u;u>>=1,s=s*s%p)if(u%2)r=r*s%p;inv[i]=r}
function reduce(a,node){
for(let i of piv){
 let k=a[i]
 if(k){let b=rows[i];for(let j=i;j<n;j++)a[j]=(a[j]+(11-k)*b[j])%11}
}
let i=a.findIndex(v=>v)
if(i<0)return
let s=inv[a[i]]
rows[i]=a.map(x=>x*s%p);piv.push(i);piv.sort((a,b)=>a-b);nodes[i]=node;rank++
}
let seed=1111
const rand=()=>mod((seed=seed*16807%2147483647))
const mul=(a,b)=>a.map((_,i)=>{let r=0;for(let j=0;j<=i;j++)r+=a[j]*b[i-j];return mod(r)})
const W=L.map(grid),dual=W.map((_,i)=>cross(W[(i+1)%3],W[(i+2)%3]))
let cost=I.filter(i=>!L.includes(i)).map(i=>[i,h[i]]).concat(ts.filter(t=>!P.includes(t)).map(t=>[t,H(t)]))
for(let rep=0;rep<(m>6?45:60)&&rank<n;rep++)for(let [i,k] of cost){
 if(k<=0||rank==n)continue
 let line=I.includes(i),v=line?grid(i):tp(i),a=seq(3,rand),b=seq(3,rand)
 let u=cross(v,a).map(mod)
 // triples p=v+t²a, l=v×a+t*(p×b); branches dual exchange
 let A=[v,[0,0,0],a],B=[u,cross(v,b),[0,0,0],cross(a,b)]
 if(line){A=[u,cross(v,b),cross(a,b)];B=[v,a]}
 let R=[...W.map(w=>A.map(y=>mod(dot(y,w)))),...dual.map(w=>B.map(y=>mod(dot(y,w))))]
 let pw=R.map(r=>{let l=[seq(k,j=>+(j==0))],v=seq(k,j=>r[j]||0);for(let j=0;j<24;j++)l.push(mul(l.at(-1),v));return l})
 let M=basis.map(e=>e.reduce((a,x,j)=>x?mul(a,pw[j][x]):a,pw[0][0]))
 for(let j=k-1;j>=0;j--)reduce(M.map(r=>r[j]),[i,a,b,j])
}
console.log(m,c.join(''),L,n,rank,n-rank,p)
if(n==rank+1)console.log("free",seq(n,i=>i).find(i=>!rows[i]))
return {basis,nodes,rank}
}
for(const [m,r,c] of todo){
 const h=Object.fromEntries(I.map((i,j)=>[i,c[j]]))
 const [n,L]=T.map(([L,P])=>[sum(base(m,h,L,P).map(o=>o.d+1)),L]).sort((a,b)=>a[0]-b[0])[0]
 assert.notEqual(dot(grid(L[0]),cross(grid(L[1]),grid(L[2])))%11,0)
 const {basis,nodes,rank}=solve(m,c,L,11)
 assert.equal(n-rank,+(m%4==0&&r==0))
 if(m>6)continue
 if(n!=rank)assert.equal(nodes[212],undefined)
 const tag=m+'_'+r
 let arcs=[],keys=[],perm=[]
 for(let [i,a,b,k] of nodes.filter(Boolean)){
   let key=[i,...a,...b]+'',u=keys.indexOf(key)
   if(u<0){u=keys.length;keys.push(key);arcs.push([i,...a,...b])}
   perm.push(u*16+k)
 }
 assert(src.includes('def a'+tag+' : List (List Nat) := '+JSON.stringify(arcs)))
 assert(src.includes('def p'+tag+' : List Nat := '+JSON.stringify(perm)))
}
const prod=(p,q)=>p.reduce((s,x,j)=>s+x*q[j],0n)
const quart=(p,[z,u,v])=>prod(p,[-3n*u*u*v*v,z*u*(z*z-u*u-3n*v*v),z*v*(z*z-v*v-3n*u*u)])
for(let i of I.concat(ts)){
 let l=I.includes(i),v=l?grid(i):tp(i)
 let [u,w]=[[1,0,0],[0,1,0],[0,0,1]].map(a=>cross(v,a)).filter(a=>a.some(x=>x)).slice(0,2)
 if(!cross(u,w).some(x=>x))w=cross(v,[0,0,1])
 let S=1n<<128n,T=S**84n
 let A=u.map((x,j)=>BigInt(x)+BigInt(w[j])*S)
 let B=cross(u,w).map((x,j)=>BigInt(x)+BigInt(cross(u,v)[j])*T+BigInt(cross(w,v)[j])*T*S)
 assert.equal(l?quart(A,B)%(T*T):quart(B,A)%T,0n)
 if(l){let p=cross(v,[3,7,13]);assert.notEqual(quart(p.map(BigInt),cross(p,[2,5,11]).map(BigInt)),0n)}
}
const h=Object.fromEntries(I.map(i=>[i,8]))
const basis=base(16,h,[1,2,16],[146,273,7]).flatMap(({w,A,d})=>seq(d+1,j=>{let a=[A[0]+j,A[1]+d-j,A[2]];return a.concat(a.map((v,i)=>v-w[i]))}))
verify16(basis)
function verify16(basis){
const cv=JSON.parse(src.match(/def coeffs : List Int :=\n(.*)/)[1])
assert.equal(cv.length,425)
assert.equal(cv[0],256)
const W=[1,2,16].map(grid),dual=W.map((_,i)=>cross(W[(i+1)%3],W[(i+2)%3]))
const T0=1n<<(128n*21n*4n),S=1n<<128n,R=S**21n,modulus=T0**8n
for(let i of I.concat(ts)){
 let l=I.includes(i),v=l?grid(i):tp(i)
 let [u,w]=[[1,0,0],[0,1,0],[0,0,1]].map(a=>cross(v,a)).filter(a=>a.some(x=>x)).slice(0,2)
 if(!cross(u,w).some(x=>x))w=cross(v,[0,0,1])
 let g=v
 let vec1=[u,w,g],f1=[1n,S,(l?T0**2n:T0**3n)*R]
 let vec2=[cross(u,w),cross(u,g),cross(w,g),cross(g,w)],f2=[1n,l?T0:T0**2n,S*(l?T0:T0**2n),f1[2]]
 let pw=W.concat(dual).map((a,j)=>{
 let [e,f]=((j<3)==l)?[vec1,f1]:[vec2,f2]
 let z=e.reduce((s,c,k)=>s+BigInt(dot(a,c))*f[k],0n)
 let xs=[1n];for(let j=0;j<16;j++)xs.push(xs.at(-1)*z%modulus)
 return xs
 })
 let r=0n
 for(let j=0;j<cv.length;j++)r+=basis[j].reduce((z,k,h)=>z*pw[h][k]%modulus,BigInt(cv[j]))
 assert.equal(r%modulus,0n)
}
}

const fs=require('fs'),p=67108763n
const H=fs.readFileSync('OpenProblems/Wave3_H_EightNineCarlson.lean','utf8')
const L=fs.readFileSync('OpenProblems/Wave4_L_Hyperbolicity.lean','utf8')
const assert=require('node:assert/strict')
const a=Array(27*25*79)
for(let m of H.matchAll(/^def tab(\d+)_(\d+) : Nat := (0x\w+)/gm)){
 let x=BigInt(m[3]),i=+m[2],k=24-m[1]
 if(i>=27)continue
 for(let j=0;j<79;j++,x>>=32n)a[(25*i+k)*79+j]=x&4294967295n
 assert.equal(x,0n)
}
const mod=x=>(x%p+p)%p
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
function add(a,b,m=1n,d=0){let c=seq(Math.max(a.length,b.length+d),i=>mod((a[i]||0n)+m*(b[i-d]||0n)));while(c.length&&!c.at(-1))c.pop();return c}
function mul(a,b){return a.reduce((r,x,i)=>add(r,b,x,i),[])}
function det(I,j=0){return I.length?I.reduce((r,x,i)=>add(r,mul(M[x][j],det(I.filter(z=>z!=x),j+1)),i%2?-1n:1n),[]):[1n]}
function inv(x){let r=1n;for(let i=p-2n;i;i>>=1n,x=x*x%p)if(i%2n)r=r*x%p;return r}
function gcd(a,b){let u=[1n],v=[],s=[],t=[1n];while(b.length){if(a.length<b.length){[a,b,u,v,s,t]=[b,a,s,t,u,v];continue}let m=-a.at(-1)*inv(b.at(-1)),d=a.length-b.length;a=add(a,b,m,d);u=add(u,s,m,d);v=add(v,t,m,d)}return [a,u,v].map(q=>add([],q,inv(a.at(-1))))}
const M0=seq(9,i=>{let r=seq(3,j=>seq(25,k=>a.slice(((3*i+j)*25+k)*79,((3*i+j)*25+k+1)*79).reduceRight((r,x)=>(2n*r+x)%p,0n)));return [...r,r[0].slice(1).map((x,i)=>x*BigInt(i+1)%p)]})
const mat=JSON.parse(H.split("def matrices : List (List Int) := ")[1].split("\n\n")[0]).map(r=>r.map(BigInt))
const vec=['B','C','O','F2'].map(n=>JSON.parse(H.split("def vec"+n+" : List Int := ")[1].split("\n")[0]).map(BigInt))
const inner=(x,y)=>x.reduce((s,z,i)=>s+y[i]*z,0n)
let v=vec.map(x=>mat.map(r=>inner(x,r)))
const show=(n,v,t='Nat')=>console.log("def "+n+" : List "+t+" := "+JSON.stringify(v,(_,x)=>typeof x=='bigint'?Number(x):x))
show('mat',mat,'(List Int)');show('vec',vec,'(List Int)')
for(let i=0;i<4;i++){
 let h=inv(mod(v[i][i]));assert(h)
 v[i]=v[i].map(x=>mod(x*h))
 for(let j=0;j<4;j++)if(i!=j)v[j]=v[j].map((x,k)=>mod(x-v[j][i]*v[i][k]))
}
const W=seq(5,i=>seq(9,j=>j<4?mod(-v[j][4+i]):BigInt(j==i+4)))
show("coeff",W,'(List Nat)')
const M=W.map(w=>seq(4,j=>w.reduce((a,t,i)=>add(a,M0[i][j],t),[])))
const A=det([0,1,2,3]),B=det([1,2,3,4])
const [g,u,h]=gcd(A,B)
assert.equal(A.length,95);assert.equal(B.length,95)
assert.deepEqual(g,[1n])
show('rA',A);show('rB',B);show('rU',u);show('rV',h)

const fs=require('fs'),p=67108763n
const H=fs.readFileSync('OpenProblems/Wave3_H_EightNineCarlson.lean','utf8')
const L=fs.readFileSync('OpenProblems/Wave4_L_Hyperbolicity.lean','utf8')
const assert=require('node:assert/strict')
const a=Array(24*25*79)
for(let m of H.matchAll(/^def tab(\d+)_(\d+) : Nat := (0x\w+)/gm)){
 let x=BigInt(m[3]),i=+m[2],k=24-m[1]
 if(i>=24&&!(i==24&&k<9))continue
 assert(L.includes(m[0]+'\n'))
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
const M=seq(8,i=>{let r=seq(3,j=>seq(25,k=>a.slice(((3*i+j)*25+k)*79,((3*i+j)*25+k+1)*79).reduceRight((r,x)=>(2n*r+x)%p,0n)));return [...r,r[0].slice(1).map((x,i)=>x*BigInt(i+1)%p)]})
let A=det([0,1,2,3]),B=det([4,5,6,7]),[g,u,v]=gcd(A,B)
console.log(A.length,B.length,g,u.length,v.length)
assert.deepEqual(g,[1n])
for(let [n,w] of Object.entries({A,B,U:u,V:v}))
 assert(L.includes('def '+n+' : List Nat := ['+w+']\n'))
const inverse=JSON.parse(L.match(/^def inverse : List \(List Nat\) := (.*)$/m)[1])
for(let i=0;i<9;i++)for(let j=0;j<9;j++)
 assert.equal(mod(seq(9,k=>a.slice((75*i+k)*79,(75*i+k+1)*79)
   .reduceRight((r,x)=>mod(2n*r+x),0n)*BigInt(inverse[k][j]))
   .reduce((a,b)=>a+b)),BigInt(i==j))

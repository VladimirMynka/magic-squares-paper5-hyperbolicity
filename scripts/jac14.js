const fs=require("fs"),assert=require("node:assert/strict")
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const p=101,m=x=>(x%p+p)%p
const pow=(a,j)=>j?m(a*pow(a,j-1)):1
const read=f=>fs.readFileSync(f,'utf8').trim().split('\n').map(l=>l.trim().split(" ").map(Number))
const E=read("orb383_14_0").slice(6)
const V=process.argv[2]?seq(8,i=>JSON.parse(fs.readFileSync('m14v'+i)).map(x=>Number(BigInt(x)%101n))):read("m14.sol")
const x=2,y=5
function add(a,b,c=1,j=0){let s=seq(Math.max(a.length,b.length+j),i=>m((a[i]||0)+c*(b[i-j]||0)));while(s.length&&!s.at(-1))s.pop();return s}
function mul(a,b){return b.reduce((s,c,i)=>add(s,a,c,i),[])}
let X=[[1-x-y],[1-x+y],[1],[1,-1],[-1,-1],[2*y,2-2*x]]
let powers=X.map(x=>{let a=[[1]];for(let i=1;i<=22;i++)a.push(mul(a.at(-1),x));return a})
function mono(B,j=-1){if(j>=0&&!B[j])return []
 return B.reduce((s,e,i)=>mul(s,powers[i][e-+(j==i)]),[j>=0?B[j]:1])}
let rows=V.map(()=>[[],[],[],[]])
E.forEach((B,i)=>{
 let A=mono(B),b=mono(B,0),c=mono(B,1),d=mono(B,5)
 let a=[A,add(add([],b,-1),c,-1),add(add([],b,-1),c),A.slice(1).map((w,k)=>m(w*(k+1)))]
 a[1]=add(a[1],d,-2,1);a[2]=add(a[2],d,2)
 V.forEach((v,j)=>a.forEach((r,k)=>rows[j][k]=add(rows[j][k],r,v[i])))
})
function det(B){if(!B.length)return [1]
 return B[0].reduce((s,w,j)=>add(s,mul(w,det(B.slice(1).map(a=>a.filter((_,k)=>k!=j)))),(-1)**j),[])}
function gcd(a,b){while(b.length){if(a.length<b.length){[a,b]=[b,a];continue}
 a=add(a,b,m(-a.at(-1)*pow(b.at(-1),99)),a.length-b.length)}return a}
let a=det(rows.slice(0,4)),b=det(rows.slice(4))
console.log(a.length,b.length,gcd(a,b))
let g=a
for(let i=0;i<8;i++)for(let j=0;j<i;j++)for(let k=0;k<j;k++)for(let l=0;l<k;l++)g=gcd(g,det([i,j,k,l].map(x=>rows[x])))
console.log(g)
assert.equal(a.length,55);assert.equal(b.length,55)
assert.equal(gcd(a,b).length,1)
if(process.argv[2]){
 const cols=read("m14.meta")[1]
 const free=seq(2569,i=>i).filter(i=>!cols.includes(i))
 assert.equal(free.length,8)
 V.forEach((v,j)=>free.forEach((l,k)=>assert.equal(!!v[l],j==k)))
 const heights=[185,181,184,185,180,189,184,191]
 let txt=E.map(z=>z.join(" ")).join("\n")+"\n"
 for(let i=0;i<8;i++){
  const vec=JSON.parse(fs.readFileSync("m14v"+i)).map(BigInt)
  assert.equal(vec.length,2569)
  assert.equal(Math.max(...vec.map(c=>(c<0n?-c:c).toString(2).length)),heights[i])
  txt+=vec.map(x=>Number((x%65537n+65537n)%65537n)).join(" ")+"\n"
 }
 fs.writeFileSync("eval14input",txt)
}

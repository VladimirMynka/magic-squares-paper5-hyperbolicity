const fs=require("fs"),assert=require('node:assert/strict')
const id=process.argv[2],sg=id.includes('-')?-1n:1n
const n=2569
const read=f=>fs.readFileSync(id+f,'utf8').trim().split('\n').map(l=>l.trim().split(" ").map(Number))
const [rows,P]=read('.meta'),r=rows.length
const LU=fs.readFileSync(id+'.fac'),U=LU.subarray(n*r)
const ar=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const A=fs.readFileSync(id+'.vec','utf8').trim().split('\n').map(l=>l.trim().split(" ").map((x,i)=>i%2?BigInt(x):Number(x)))
function residual(v,all=false){let u=[]
 for(let i of all?A.keys():rows){let z=0n,a=A[i];for(let j=0;j<a.length;j+=2)z+=a[j+1]*v[a[j]];u[i]=z}
 return u}
const mod=x=>(x%101+101)%101
function solve(b){
 let x=new Int32Array(n),y=new Int32Array(r)
 for(let i=0;i<r;i++){
  let t=b[i],a=i*n
  for(let j=0;j<i;j++)t-=LU[a+j]*y[j]
  y[i]=mod((t%101)*LU[a+i])
 }
 for(let i=r-1;i>=0;i--){
  let t=y[i],a=i*n
  for(let j=P[i]+1;j<n;j++)t-=U[a+j]*x[j]
  x[P[i]]=mod(t)
 }
 return x
}
const abs=x=>x<0n?-x:x
function gcd(a,b){while(b)[a,b]=[b,a%b];return abs(a)}
function reconstruct(v,m){
 let D=1n
 for(let x of v){
  let a=m,b=x,u=0n,t=1n
  while(2n*b*b>m){
   let q=a/b
   ;[a,b,u,t]=[b,a-q*b,t,u-q*t]
  }
  D=D/gcd(D,t)*abs(t)
  if(D*D>m)return
 }
 let V=v.map(x=>{let y=x*D%m;return 2n*y>m?y-m:y})
 if(V.every(x=>x*x*2n<m))return V
}
for(let [idx,start] of read('.sol').entries()){
 let v=start.map(BigInt),m=101n
 for(let rep=1;rep<=100;rep++){
  let u=residual(v)
  assert(u.every(a=>a%m==0n))
  if(rep%4==0){
   let V=reconstruct(v,m)
   if(V&&residual(V,true).every(x=>!x)){
    fs.writeFileSync(id+'v'+idx,JSON.stringify(V.map(String)))
    console.log(id,idx,rep,V.reduce((s,x)=>Math.max(s,abs(x).toString(2).length),0))
    break
   }
  }
  let d=solve(rows.map(i=>Number((-u[i]/m)%101n)))
  v=v.map((x,i)=>x+BigInt(d[i])*m)
  m*=101n
 }
}

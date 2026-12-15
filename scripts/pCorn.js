const fs=require("fs"),assert=require('node:assert/strict')
const id=process.argv[2],sg=id.includes('-')?-1n:1n
const {columns,keys}=JSON.parse(fs.readFileSync(id+'.json')),n=columns.length
const read=f=>fs.readFileSync(id+f,'utf8').trim().split('\n').map(l=>l.trim().split(" ").map(Number))
const [rows,P]=read('.meta'),r=rows.length
const LU=fs.readFileSync(id+'.fac'),U=LU.subarray(n*r)
const ar=(n,f)=>Array.from({length:n},(_,i)=>f(i))
let C=ar(86,()=>ar(86,()=>0n))
for(let i=0;i<86;i++)for(let j=0;j<=i;j++)C[i][j]=(j==0?1n:C[i-1][j-1]+C[i-1][j])
const sign=j=>j%2?-1n:1n
const ax=k=>12-((k+1)>>1)
const pol=ar(25,k=>ar(85,i=>{
 const z=[],y=[]
 let a=ax(k)
 for(let j=0;j<=a;j++)z.push([i+2*j,C[a][j]*sign(a-j)])
 for(let l=a;l<24;l++){
  let b=z.reduce((r,[w,c])=>r+c*(C[w]?.[l]||0n),0n)
  if(b)y.push([l,b])
 }
 return [z,y]
}))
const ids=keys.map(s=>[s[0],...s.slice(1).split(',').map(Number)])
function residual(v){
 let plane=()=>ar(25,()=>ar(85,()=>Array(85).fill(0n)))
 let A=plane(),B=plane(),V=plane()
 function col(k,i,j,c){
   if(!c)return
   let x=pol[k][i],y=pol[24-k][j]
   for(let [s,b] of x[0])for(let [t,d] of y[0])A[k][s][t]+=c*b*d
 }
 columns.forEach(([k,i,j],w)=>{col(k,i,j,v[w]);if(k!=12||i!=j)col(24-k,j,i,sg*v[w])})
 let H=[A,A]
 for(let h of [2,3]){
  let E=plane(),F=plane()
  for(let k=0;k<=24;k++){
   for(let i=0;i<=72;i++)for(let j=0;i+j<=84;j++){
    let b=A[k][i][j]
    if(!b)continue
    for(let t=0;t<=j&&t<24;t++)E[k][i][t]+=b*C[j][t]*(h==3?sign(j-t):1n)
   }
   for(let i=0;i<=72;i++)for(let t=0;t<24;t++){
    let b=E[k][i][t]
    if(!b)continue
    for(let s=0;s<=i&&s+t<24;s++)F[k][s][t]+=b*C[i][s]
   }
  }
  H[h]=F
 }
 for(let k=0;k<=24;k++){
  for(let i=0;i<=72;i++)for(let j=0;i+j<=84;j++){
   let x=A[k][i][j];if(!x)continue
   for(let e=0;e<=j;e++)B[k][i+j-e][e]+=x*C[j][e]*sign(j-e)
  }
  for(let u=0;u<=84;u++)for(let e=0;u+e<=84;e++){
   let x=B[k][u][e];if(!x)continue
   for(let J=k;J<=24;J++)V[J][u][e]+=x*C[24-k][J-k]*sign(J-k)
  }
 }
 return ids.map(([ty,h,d,j,t])=>{
   if(ty=='s')return H[h][d][j][t]
   if(ty=='z')return V[h][d][j]
   let s=0n
   if(ty=='a'){
    for(let k=0;k<=24-j;k++)if(t>=k&&d>=t-k)s+=H[h][k][t-k][d-t+k]*C[24-k][j]
   }else{
    for(let e=Math.max(j,Math.ceil(h/2));e+d<=84;e++)s+=V[h][d][e]*C[e][j]<<BigInt(e-j)
   }
   return s
 })
}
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
 for(let rep=1;rep<=300;rep++){
  let u=residual(v)
  assert(u.every(a=>a%m==0n))
  if(rep%4==0){
   let V=reconstruct(v,m)
   if(V&&residual(V).every(x=>!x)){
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

const fs=require('fs'), assert=require('node:assert/strict')
const id=process.argv[2],sg=id.includes('-')?-1n:1n
const {columns}=JSON.parse(fs.readFileSync(id+'.json')),n=columns.length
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
 for(let k=0;k<=24;k++)for(let d=0;d<=84;d++)for(let i=0;i<=d;i++){
  if(d>82||2*i>142-3*k||2*(d-i)>70+3*k)assert.equal(A[k][i][d-i],0n)
  if(2*i>140-3*k||2*(d-i)<k)assert.equal(V[k][i][d-i],0n)
 }
 for(let k=0;k<=24;k++)for(let d=0;d<=84;d++)
  for(let l=0;2*l<k;l++)for(let a of [-2n,2n]){
   let z=0n;for(let e=l;e+d<=84;e++)z+=V[k][d][e]*C[e][l]*a**BigInt(e-l)
   assert.equal(z,0n)
  }
 for(let h of [0,1,2,3])for(let d=0;d<=84;d++)
  for(let l=0;l<=24&&(h?2*d+l<(h==1?48:46):d>58+l);l++){
   let z=Array(110).fill(0n)
   for(let k=0;k+l<=24;k++)for(let i=0;i<=d;i++)
    z[k+i]+=H[h][k][i][d-i]*C[24-k][l]
   assert(z.every(x=>x==0n))
  }
}
let count=+process.argv[3]
let vs=ar(count,j=>JSON.parse(fs.readFileSync(id+'v'+j)).map(BigInt))
for(let v of vs){
 assert.equal(v.length,n)
 assert(v.some(x=>x!=0n))
 residual(v)
}
const m=vs.map(v=>v.slice())
let piv=[]
for(let i=0;i<count;i++){
 let k=m[i].findIndex(x=>x!=0n)
 assert(k>=0)
 piv.push(k)
 for(let j=i+1;j<count;j++)m[j]=m[j].map((x,l)=>x*m[i][k]-m[i][l]*m[j][k])
}
console.log(id,piv)

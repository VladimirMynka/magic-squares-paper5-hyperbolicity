const fs=require('fs')
const [swap,par]=process.argv.slice(2).map(Number)
const columns=[],p=101
const ar=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const ax=k=>12-((k+1)>>1), low=k=>Math.max(2,12-(k>>1)), add=k=>low(k)-ax(k)
for(let k=0;k<=12;k++){
 let a=ax(k),b=ax(24-k),x=2*a+low(k),y=2*b+low(24-k)
 for(let i=0;i+x<=71-1.5*k;i++)for(let j=0;j+y<=71-1.5*(24-k)&&x+y+i+j<=82;j++)
 if((x+y+i+j)%2==par&&(k<12||i<j||i==j&&swap==1)&&i+j+x+y-2*a-2*b>=20)
   columns.push([k,i+low(k),j+low(24-k)])
}
const n=columns.length
let bin=ar(82,()=>new Int32Array(82))
for(let i=0;i<82;i++)for(let j=0;j<=i;j++)bin[i][j]=(j==0?1:bin[i-1][j-1]+bin[i-1][j])%p
const sign=i=>i%2?-1:1,exp=ar(82,i=>Number(2n**BigInt(i)%101n))
let rows=new Map(),cnt=0
function row(key){
 if(rows.has(key))return rows.get(key)
 let a=new Int32Array(n);rows.set(key,a);return a
}
const angular=ar(4,h=>ar(85,d=>ar(Math.max(0,!h?d-58:d>=(h==1?20:19)&&d<24?(h==1?48:46)-2*d:0),j=>ar(d+25-j,t=>row('a'+[h,d,j,t])))))
const small=ar(4,h=>h>=2?ar(25,k=>ar(20,i=>ar(20-i,j=>i>=ax(k)&&j>=ax(24-k)?row('s'+[h,k,i,j]):null))):[])
const zero=ar(25,J=>ar(85,d=>ar(85-d,e=>e*2<J||2*d>140-3*J?row('z'+[J,d,e]):null)))
const two=ar(25,J=>ar(73,d=>ar(Math.max(2,Math.ceil(J/2)),j=>row('t'+[J,d,j]))))
const poly=ar(25,k=>ar(85,i=>{
 const z=[],y=[]
 let a=ax(k)
 for(let j=0;j<=a;j++)z.push([i+2*j,bin[a][j]*sign(a-j)])
 for(let l=a;l<24;l++){
  let r=z.reduce((r,[w,c])=>r+c*(bin[w]?.[l]||0),0)%p
  if(r)y.push([l,r])
 }
 return [z,y]
}))
function col(w,k,i,j,c){
 let [X,X1]=poly[k][i],[Y,Y1]=poly[24-k][j]
 for(let h of [0,1,2,3]){
  for(let [a,A] of h>=2?X1:X)for(let [b,B] of h>=2?Y1:Y){
   let d=a+b
   if(h&&d>=24)continue
   let v=c*A*B*(h==3?sign(j-b):1)%p
   if(h>=2&&d<19){small[h][k][a][b][w]+=v;continue}
   let block=angular[h][d]
   for(let l=0;l<block.length&&l<=24-k;l++)block[l][a+k][w]+=v*bin[24-k][l]
   if(h)continue
   for(let e=0;e<=b;e++){
    let u=d-e, f=v*bin[b][e]*sign(b-e)%p
    for(let J=k;J<=24;J++){
     let g=f*bin[24-k][J-k]*sign(J-k)%p
     let z=zero[J][u][e]
     if(z)z[w]+=g
     else if(u<=72){
      let t=two[J][u]
      for(let l=0;l<t.length&&l<=e;l++)t[l][w]+=g*bin[e][l]*exp[e-l]%p
     }
    }
   }
  }
 }
}
columns.forEach(([k,i,j],w)=>{col(w,k,i,j,1);if(k!=12||i!=j)col(w,24-k,j,i,swap)})
let data=[],keys=[]
for(let [key,R] of rows){
 let b=Buffer.from(R.map(x=>(x%p+p)%p))
 let s=b.reduce((s,x)=>s+!!x,0)
 if(s)data.push([s,key,b])
}
data.sort((a,b)=>a[0]-b[0])
const id='edge'+swap+par
fs.writeFileSync(id+'.bin',Buffer.concat(data.map(d=>d[2])))
fs.writeFileSync(id+'.json',JSON.stringify({columns,keys:data.map(d=>d[1])}))
console.log(n,data.length)

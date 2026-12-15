const fs=require('fs'),assert=require('node:assert/strict')
const read=s=>JSON.parse(fs.readFileSync(s))
assert(read("axis11").flat().every(r=>!r.length))
for(let dir of [1,0]){
 const n=dir?3:4,L=1n<<1024n
 const mv=(q,a,b)=>{let r=Array(60).fill(0n)
 q.forEach((c,i)=>{if(!c.length)return
 let e=Math.floor(i/15),t=i%15
 if(e+a<0||t+b<0||e+t+a+b>=n)return
 let S=c.reduceRight((s,v,j)=>s*L+BigInt(v),0n)
 let d=c.slice(1).reduceRight((s,v,j)=>s*L+BigInt(v)*BigInt(j+1),0n)
 r[i+15*a+b]=a?BigInt(e)*S:b?BigInt(t)*S:S
 })
 return r}
 const ds=q=>mv(q.map(c=>c.slice(1).map((u,i)=>BigInt(u)*BigInt(i+1))),0,0)
 const plus=(u,v,k=1n)=>u.map((x,i)=>x+k*v[i])
 const mul=(u,v)=>{let r=Array(60).fill(0n);for(let i=0;i<60;i++)if(u[i])for(let j=0;j<60;j++)if(v[j]&&i%15+j%15+Math.floor(i/15)+Math.floor(j/15)<n)r[i+j]+=u[i]*v[j];return r}
 const A=read("axis"+dir+"0").map(q=>[mv(q,0,0),plus(ds(q),mv(q,-1,1)),mv(q,0,-1)])
 for(let [i,j,k] of [[0,1,2],[3,4,5],[6,7,0]]){
 let r=Array(60).fill(0n)
 for(let t=0;t<3;t++){let a=(t+1)%3,b=(t+2)%3
 r=plus(r,mul(A[i][t],plus(mul(A[j][a],A[k][b]),mul(A[j][b],A[k][a]),-1n)))}
 console.log(dir,i,r.map((v,l)=>v?l:-1).filter(l=>l>=0));assert(r.every(x=>!x))
 }
}

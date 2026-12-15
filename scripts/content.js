const assert=require("node:assert/strict")
const a=require("fs").readFileSync(process.argv[2],"utf8").trim().split(/\s+/).map(BigInt)
const p=67108763n
function pow(x,n){let r=1n;while(n){if(n%2n)r=r*x%p;x=x*x%p;n/=2n}return r}
function mul(x,y){return x.map((_,i)=>x.slice(0,i+1).reduce((s,c,j)=>s+c*y[i-j],0n)%p)}
for(let [n,d,g] of [[0,1,12],[1,1,3],[-1,1,3],[9,2,12],[4,1,3],[5,1,3],[7,1,12],[11,1,12],[9,1,3],[3,1,0],[7,3,0],[11,3,0],[1,0,0]]){
 let b=BigInt(n)*pow(BigInt(d),p-2n)%p,values=[]
 for(let u=0n;u<=71n;u++){
 let v=Array.from({length:3},(_,j)=>Array.from({length:3},(_,r)=>{
 let w=Array(g+1).fill(0n)
 for(let k=0;k<=24;k++){
 let t=Array(g+1).fill(0n)
 for(let i=78;i>=0;i--){
 let c=a[((3*j+(r==2?0:r))*25+k)*79+i]
 if(r==1)c+=u*a[((3*j+2)*25+k)*79+i]
 if(d){for(let z=g;z>=1;z--)t[z]=(b*t[z]+t[z-1])%p;t[0]=(b*t[0]+c)%p}
 else if(i==(r==1?77:78))t[0]=c%p
 }
 let h=r==2?(k?BigInt(k)*pow(u,BigInt(k-1)):0n):pow(u,BigInt(k))
 w=w.map((x,i)=>(x+h*t[i])%p)
 }
 return w
 }))
 let det=Array(g+1).fill(0n)
 for(let i=0;i<3;i++){
 let x=v[i],y=v[(i+1)%3],z=v[(i+2)%3],h=mul(y[0],z[1]),l=mul(y[1],z[0])
 det=mul(x[2],h.map((w,j)=>w-l[j])).map((w,j)=>(w+det[j])%p)
 }
 assert(det.slice(0,g).every(x=>!x))
 values.push(det[g])
 }
 assert(values.some(Boolean));console.log(n,d,g)
}

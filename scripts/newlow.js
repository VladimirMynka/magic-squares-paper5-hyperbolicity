const assert=require("node:assert/strict")
const H=1024n,S=1n<<H
const bin=[[1n]]
for(let n=1;n<105;n++)bin.push(Array.from({length:n+1},(_,i)=>(bin[n-1][i]||0n)+(bin[n-1][i-1]||0n)))
const cs=[
[-4,-5,8,0,-8,-5,-7,2,-2],[0,7,-2,6,1,-7,1,6,5],[-9,-2,-9,8,-5,8,0,4,8],
[0,3,-5,-4,-1,-3,-2,-1,2],[4,8,3,2,6,4,-7,-1,3],[-6,9,6,-3,6,1,-6,4,5],
[-1,-5,-9,5,3,-6,1,8,9],[-1,-1,3,0,8,-7,-4,-7,-2],[5,5,-3,-4,-6,8,8,5,-2]]
const data=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'))
for(let Q of data)assert(Q.reduce((h,[k,x,y,c])=>h+(BigInt(c)<0n?-BigInt(c):BigInt(c)),0n)<2n**100n)
const profiles={
 A:[12,[[0,47],[23,1],[24,0]]],B:[3,[[0,65],[32,1],[33,0]]],
 C:[3,[[0,66],[1,63],[29,7],[36,0]]],D:[0,[[0,19],[1,16],[17,0]]],
 E:[0,[[0,2],[2,0]]],F:[0,[[0,1],[1,0]]],F3:[3,[[0,1],[1,0]]],G:[0,[[0,55],[2,52],[52,2],[56,0]]]}
function run(name,m,b,u,l=1n,swap=false){
 const [g,points]=profiles[name],lim=g+points.at(-1)[0],inf=name=='G'
 const baseP=Array.from({length:79},(_,j)=>(S*BigInt(m)+BigInt(b))**BigInt(j))
 const bound=Array.from({length:lim},(_,i)=>{
 if(i<g)return 73
 let j=points.findIndex(([x])=>x>i-g),[x,y]=points[j-1],[a,c]=points[j]
 return Math.ceil(((a-i+g)*y+(i-g-x)*c)/(a-x))
 })
 function blank(){return Array.from({length:lim},()=>Array(73).fill(0n))}
 const mult=Array.from({length:26},(_,k)=>Array.from({length:Math.min(k+1,bound[0])},(_,j)=>bin[k][j]*u**BigInt(k-j)*l**BigInt(25-k)))
 let mats=[]
 for(let Q of data){
 let raw=[blank(),blank(),blank()]
 for(let [k,x,y,v] of Q){
 if(swap){[x,y]=[y,x];k=24-k}
 let c=BigInt(v)
 function add(r,x,y,j,c){
 if(!c)return
 if(inf){let i=(r==1?77:78)-x-y;if(i<lim)raw[r][i][j]+=c<<(H*BigInt(y))}
 else for(let i=0;i<=y&&i<lim;i++){
 let h=c*bin[y][i]
 if(!m)raw[r][i][j]+=(h*BigInt(b)**BigInt(y-i))<<(H*BigInt(x))
 else if(!b)raw[r][i][j]+=(h*BigInt(m)**BigInt(y-i))<<(H*BigInt(x+y-i))
 else raw[r][i][j]+=(h*baseP[y-i])<<(H*BigInt(x))
 }
 }
 add(0,x,y,k,c)
 add(1,x-1,y,k,c*BigInt(x));add(1,x,y-1,k+1,c*BigInt(y))
 add(2,x,y,k-1,c*BigInt(k))
 }
 let rows=raw.map(R=>{
 let out=[]
 for(let i=0;i<lim;i++){
 let w=Array(bound[i]).fill(0n)
 for(let k=0;k<=25;k++)if(R[i][k])for(let j=0;j<Math.min(mult[k].length,bound[i]);j++)w[j]+=R[i][k]*mult[k][j]
 for(let j=0;j<w.length;j++)if(w[j])out.push([i,j,w[j]])
 }
 return out
 })
 mats.push(rows)
 }
 function prod(Z,A,B,sgn,cut=bound){
 for(let [a,b,x] of A)for(let [i,j,y] of B){
 if(a+i>=lim)break
 if(b+j<cut[a+i])Z[a+i][b+j]+=sgn==1?x*y:-x*y
 }}
 for(let q=0;q<3;q++){
 let R=cs.slice(3*q,3*q+3).map(row=>[0,1,2].map(j=>{
 let w=blank(),out=[]
 for(let k=0;k<9;k++)for(let [a,b,x] of mats[k][j])w[a][b]+=BigInt(row[k])*x
 for(let a=0;a<lim;a++)for(let b=0;b<bound[a];b++)if(w[a][b])out.push([a,b,w[a][b]])
 return out
 }))
 let det=blank()
 for(let i=0;i<3;i++){
 let U=R[(i+1)%3],V=R[(i+2)%3],w=blank(),out=[]
 let cut=bound.map((_,j)=>R[i][2].reduce((z,[a,b])=>Math.max(z,(bound[a+j]||0)-b),0))
 prod(w,U[0],V[1],1,cut);prod(w,V[0],U[1],-1,cut)
 for(let a=0;a<lim;a++)for(let b=0;b<bound[a];b++)if(w[a][b])out.push([a,b,w[a][b]])
 prod(det,out,R[i][2],1)
 }
 assert(det.every(row=>row.every(x=>!x)),name+' '+m+' '+b+' '+q)
 }
 console.log(name,m,b,swap)
}
let k=0
function job(...a){if(k++%4==+process.argv[3])run(...a)}
for(let b of [0,1,-1])for(let swap of [false,true])job(b?'B':'A',0,b,0n,1n,swap)
for(let b of [2,-2])job('A',-1,b,-1n)
job('C',-1,0,-1n);job('F3',-1,0,1n)
job('D',1,0,1n);job('E',1,0,-1n)
for(let i of [1,-1]){
 job('F',1,2*i,1n);job('E',1,2*i,S+3n*BigInt(i),S-BigInt(i))
}
job('G',0,0,S)

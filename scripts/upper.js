const assert=require('node:assert/strict')
const inp=require('fs').readFileSync(process.argv[2],'utf8').split('\n').slice(1).join('\n')
const data=JSON.parse(inp.replace(/: *(-?[0-9]+)(?=\s*[,}])/g,':"$1"')).tensors
const bin=[[1n]]
for(let n=1;n<105;n++)bin.push(Array.from({length:n+1},(_,i)=>(bin[n-1][i]||0n)+(bin[n-1][i-1]||0n)))
function expand(P,fn){
 let map=new Map()
 function add(k,x,y,c){
 if(!c)return
 assert(0<=x&&x<128&&0<=y&&y<128)
 let i=k*16384+x*128+y
 map.set(i,(map.get(i)||0n)+c)
 }
 for(let a of P)fn(add,...a)
 let r=[]
 for(let [i,c] of map)if(c)r.push([i>>14,i>>7&127,i&127,c])
 return r
}
function shift(P,a,b){
 let Q=expand(P,(add,k,x,y,c)=>{
 if(!a)add(k,x,y,c)
 else for(let j=0;j<=x;j++)add(k,j,y,c*bin[x][j]*BigInt(a)**BigInt(x-j))
 })
 return expand(Q,(add,k,x,y,c)=>{
 if(!b)add(k,x,y,c)
 else for(let j=0;j<=y;j++)add(k,x,j,c*bin[y][j]*BigInt(b)**BigInt(y-j))
 })
}
function radial(P){
 return expand(P,(add,k,x,y,c)=>{
 for(let K=k;K<=24;K++)add(K,x,y+K-k,c*bin[24-k][K-k])
 })
}
const cs=[
[-4,-5,8,0,-8,-5,-7,2,-2],[0,7,-2,6,1,-7,1,6,5],[-9,-2,-9,8,-5,8,0,4,8],
[0,3,-5,-4,-1,-3,-2,-1,2],[4,8,3,2,6,4,-7,-1,3],[-6,9,6,-3,6,1,-6,4,5],
[-1,-5,-9,5,3,-6,1,8,9],[-1,-1,3,0,8,-7,-4,-7,-2],[5,5,-3,-4,-6,8,8,5,-2]]
const out=Array(9*3*25*79).fill(0n)
function restrict(P,n){
 const a=Array(3*25*79).fill(0n)
 for(let [k,x,y,c] of P)for(let i=0;i<=y;i++){
 let h=c*bin[y][i]*(-2n)**BigInt(i)*9n**BigInt(y-i)
 let j=(24-k)*79+x+i
 a[j]+=h
 if(x)a[j+1975-1]+=h*BigInt(x)
 if(i)a[j+3950-1]-=h*BigInt(i)/2n
 }
 for(let r=0;r<9;r++)for(let j=0;j<a.length;j++)out[r*a.length+j]+=BigInt(cs[r][n-1])*a[j]
}
for(let n=1;n<=9;n++){
 let Q=[]
 for(let [k,d] of Object.entries(data['pp_'+n]))for(let [xy,v] of Object.entries(d))
 Q.push([+k,...xy.split(',').map(Number),BigInt(v)])
 let P=expand(Q,(add,k,x,y,c)=>{
 let a=12-(k>>1),b=12-((24-k)>>1)
 for(let i=0;i<=a;i++)for(let j=0;j<=b;j++)
 add(k,x+a+2*i,y+b+2*j,c*bin[a][i]*bin[b][j]*((a+b-i-j)%2?-1n:1n))
 })
 assert(P.length&&P.every(([k,x,y])=>x+y<=78&&x<=64&&y<=64&&2*x<=144-3*k&&2*y<=72+3*k))
 for(let [a,b] of [[0,0],[1,1],[1,-1],[-1,1],[-1,-1]]){
 let p=shift(P,a,b).filter(([k,x,y])=>x+y<24)
 let z=expand(p,(add,k,x,y,c)=>add(k,x+y,y,c))
 assert(radial(z).every(([K,d])=>2*d>=24+K))
 }
 let H=expand(P,(add,k,x,y,c)=>add(k,78-x-y,y,c))
 assert(radial(H).every(([K,d])=>d>=K-6))
 let V=expand(P,(add,k,x,y,c)=>{
 for(let j=0;j<=y;j++)add(k,x+y-j,j,c*bin[y][j]*((y-j)%2?-1n:1n))
 })
 let W=expand(V,(add,k,x,y,c)=>{
 for(let J=k;J<=24;J++)add(J,x,y,c*bin[24-k][J-k]*((J-k)%2?-1n:1n))
 })
 assert(W.every(([J,x])=>2*x<=144-3*J))
 for(let a of [-2,0,2])assert(shift(W,0,a).every(([J,x,y])=>2*y>=J))
 restrict(P,n)
}
console.log(out.map(x=>Number((x%67108763n+67108763n)%67108763n)).join(" "))


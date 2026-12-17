let s=require('fs').readFileSync(require('path').resolve(__dirname,'../lean/hyperbolicity-jets-cert/Certificates/Wave3_H_EightNineCarlson.lean'),'utf8')
let B=Array.from({length:25},(_,k)=>JSON.parse(s.split('def block'+k+' : List (List Nat) := ')[1].split(']]')[0].replace(/0x[0-9a-f]+/gi,a=>'"'+a+'"')+']]').map(R=>R.map((a,j)=>{let l=[];for(let i=2;i<a.length;i+=20)l.unshift((BigInt("0x"+a.slice(i,i+20))-(67108763n<<42n)));return l})))
let ar=(n,f)=>Array.from({length:n},(_,i)=>f(i))
let C=[[1n]]
for(let n=1;n<=90;n++)C.push(ar(n+1,i=>(C[n-1][i]||0n)+(C[n-1][i-1]||0n)))
function change(n){return ar(n+1,i=>{let a=[1n];for(let j=0;j<n;j++)a=ar(j+2,h=>(a[h]||0n)+(j<i?-1n:1n)*(a[h-1]||0n));return a})}
let T=ar(79,change)
for(let z=0;z<9;z++){
let arr=()=>ar(79,n=>ar(n+1,i=>ar(25,()=>0n))),A=arr(),D=arr(),E=arr()
B.forEach((R,k)=>R[z].forEach((L,j)=>L.forEach((v,h)=>{
if(!v)return
let a=12-(k>>1),b=(k+1)>>1
for(let r=0;r<=a;r++)for(let q=0;q<=b;q++){
let i=2*h+((k+j)%2)+a+2*r,n=i+j+b+2*q
A[n][i][k]+=v*C[a][r]*C[b][q]*(-1n)**BigInt(a+b-r-q)
}})))
A.forEach((R,n)=>R.forEach((L,i)=>L.forEach((v,k)=>{
if(v)T[n][i].forEach((w,j)=>D[n][j][k]+=v*w)
})))
D.forEach((R,n)=>R.forEach((L,j)=>L.forEach((v,k)=>{
if(v)T[24][k].forEach((w,r)=>E[n][j][24-r]+=v*w)
})))
let M=new Map()
function add(i,j,k,v){let a=[i,j,k].join();M.set(a,(M.get(a)||0n)+v)}
E.forEach((R,n)=>R.forEach((L,j)=>L.forEach((v,k)=>{
if(!v)return
add(n-j,j,k,-v)
for(let l=0;l<=k;l++)add(n-j+k-l,60-n+l,l,v*C[k][l]*(-1n)**BigInt(l))
})))
console.log(z,[...M.values()].filter(Boolean).length)
}

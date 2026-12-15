const assert=require("node:assert/strict")
function invariant(a,d,c,l,m,t,h){
 let chi=0n,g=0n
 for(let j=0;3*j<=m;j++){
   let n=m-3*j,b=t-a*j,K=a*a*d
   chi+=BigInt(n+1)*BigInt((K+c)/12+d*(b*b+a*b*(1-n))/2)
       +BigInt((n+1)*n*((n-1)*K-(n+2)*c))/6n
   for(let w=j;w<h;w++)for(let r=0;r<=n&&r+j<=w;r++)
     g+=BigInt(2*(n-r+j-w)-1)
 }
 assert(a*m>3*(a+t))
 return [chi,g,chi+BigInt(l)*g]
}
function gg(l,m,h){
 let chi=0n,g=0n
 for(let k=0;3*k<=m;k++)for(let j=0;3*k+2*j<=m;j++){
   let i=m-3*k-2*j,n=i+j+k
   let q=i*(i+2)+j*(j+2)+k*(k+2)
   let rank=BigInt((1+i)*(1+j)*(1+k))
   chi+=rank*BigInt(80-64*n+16*n*n)-rank*BigInt(112*q)/3n
 }
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
 let P=seq(m+1,()=>seq(m+1,()=>0n))
 for(let i=0;i<=m;i++)for(let j=0;i+2*j<=m;j++)
   for(let k=0;i+2*j+3*k<=m;k++)P[i+2*j+3*k][i+j+k]++
 for(let u=0;u<=m;u++)for(let a=0;a<=u&&a<h;a++)if(P[u][a])
   for(let b=0;b<=m-u;b++)if(P[m-u][b])
     g+=P[u][a]*P[m-u][b]*BigInt((h-a)*(2*b-h-a))
 assert(m>9)
 return [chi,g,chi+BigInt(l)*g]
}
for(let [m,t,h] of [[16,1,9],[43,9,23],[87,22,46],[325,93,175]])
 console.log(invariant(3,64,768,256,m,t,h))
for(let [m,t,h] of [[205,1,111],[1000,7,540]])
 console.log(invariant(2,32,256,96,m,t,h))
for(let [l,m,h] of [[96,74,27],[80,116,42],[64,236,85]])
 console.log(gg(l,m,h))

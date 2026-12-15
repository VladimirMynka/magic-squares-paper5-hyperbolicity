const assert=require("node:assert/strict")
function jet(a,d,c,k,m,t){
 const K=a*a*d
 let R=Array(m+1).fill(0n),B=R.slice(),C=R.slice(),Q=R.slice()
 R[0]=1n
 for(let j=1;j<=k;j++){
  const div=x=>{let y=x.slice();for(let i=j;i<=m;i++)y[i]+=y[i-j];return y}
  const L=x=>div(Array(j).fill(0n).concat(x.slice(0,-j)))
  const add=(x,y)=>x.map((a,i)=>a+y[i]),lr=L(R),lb=L(B)
  C=add(add(C,add(lb,lb)),L(lr));B=add(B,lr);Q=add(Q,div(lr))
  ;[R,B,C,Q]=[R,B,C,Q].map(x=>div(div(x)))
 }
 assert(a*m>2*k*(a+t))
 return BigInt((K+c)/12+(a*t+t*t)*d/2)*R[m]-BigInt(K/2+t*a*d)*B[m]
        +BigInt(K/2)*C[m]+BigInt(K/2-c)*Q[m]
}
assert.equal(jet(2,32,256,4,1602,1),763100047174552992n)
assert.equal(jet(2,32,256,10,228,10),2890134857865154560n)
assert.equal(jet(3,64,768,2,159,1),24655104n)
assert.equal(jet(3,64,768,6,285,50),43343875481454048n)

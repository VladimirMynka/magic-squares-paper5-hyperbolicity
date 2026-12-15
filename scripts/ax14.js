const fs=require('fs')
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const E=fs.readFileSync("orb383_14_0","utf8").trim().split('\n').slice(6).map(l=>l.split(' ').map(Number))
const V=seq(8,i=>JSON.parse(fs.readFileSync('m14v'+i)).map(BigInt))
const L=1n<<320n
for(let [dir,a] of [[1,1n],[1,0n],[0,0n]]){
 let h=a==1n?2:6,D=15,mask=(i,j)=>a?i<h:i+j<h
 let U=dir?[[1n-a-L,-1n,0n],[1n-a+L,-1n,0n],[1n,0n,0n],[-1n,0n,1n],[-1n,0n,-1n],[2n*(1n-a),-2n,2n*L]]:
 [[1n-L,-1n,0n],[1n-L,1n,0n],[1n,0n,0n],[1n,0n,-1n],[-1n,0n,-1n],[0n,2n,2n*(1n-L)]]
 let M=V.map(()=>Array(h*D).fill(0n))
 for(let [l,B] of E.entries()){
   let r=Array(h*D).fill(0n);r[0]=1n
   for(let b=0;b<6;b++){
    let [u,v,w]=U[b]
    for(let k=0;k<B[b];k++)for(let i=h-1;i>=0;i--)for(let j=(a?14:h-i-1);j>=0;j--){
     let n=D*i+j
     r[n]=r[n]*u+(i?v*r[n-D]:0n)+(j?w*r[n-1]:0n)
    }
   }
   for(let i=0;i<M.length;i++)for(let j=0;j<r.length;j++)M[i][j]+=V[i][l]*r[j]
 }
 let get=f=>{let a=[];while(f){let n=f&(L-1n);if(n>=L/2n)n-=L;a.push(n);f=(f-n)>>320n}return a}
 fs.writeFileSync('axis'+dir+Number(a),JSON.stringify(M.map(v=>v.map(t=>get(t).map(String)))))
 console.log(dir,a,M.map(v=>v.map((q,i)=>q?i:0).filter(i=>v[i]).sort((i,j)=>(i%15+Math.floor(i/15))-(j%15+Math.floor(j/15))).slice(0,6)))
}

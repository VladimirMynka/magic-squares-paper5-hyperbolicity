const fs=require("fs"),assert=require("node:assert/strict")
const h=[14,14,14],H=[14+12+14,14+12+14,14+10+14]
const E=[]
for(let x=-14;x<=22;x++)for(let y=-14;y<=22;y++){
 let w=[x,y,8-x-y]
 let A=w.map((a,i)=>Math.max(0,a,-a,2*Math.ceil((2*(H[i]-14)-14)/4)-44+3*a))
 let d=22-A.reduce((r,s)=>r+s)
 for(let j=0;j<=d;j++){
   let a=[A[0]+j,A[1]+d-j,A[2]],b=a.map((t,i)=>t-w[i])
   assert(a.every((t,i)=>t>=0&&b[i]>=0&&14+2*t-b[i]>=h[i]))
   assert.equal(a.reduce((u,v)=>u+v),22)
   assert.equal(b.reduce((u,v)=>u+v),14)
   E.push(a.concat(b))
 }
}
assert.equal(E.length,2569)
let header=[14,0,E.length,5,1,-1,-1,1,-1,1,1,0,0,0,1,1,0,1,-1,-2,-2,0]
let sides=[[10,1,1,-1,0],[12,1,1,0,-1],[12,1,1,0,1],[12,1,1,1,-1],[12,1,1,1,1]]
fs.writeFileSync("orb383_14_0",[header,...sides,...E].map(r=>r.join(" ")).join("\n")+"\n")

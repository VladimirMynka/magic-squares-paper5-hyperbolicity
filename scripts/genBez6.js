const fs=require('fs')
let s=fs.readFileSync('jac14.js','utf8').split('console.log(a.length')[0]
s+=`
function eg(a,b){
 let u=[1],v=[],s=[],t=[1]
 while(b.length){
 if(a.length<b.length){[a,b,u,v,s,t]=[b,a,v,u,t,s];continue}
 let w=m(-a.at(-1)*pow(b.at(-1),99)),j=a.length-b.length
 a=add(a,b,w,j);u=add(u,v,w,j);s=add(s,t,w,j)
 }
 assert.equal(a.length,1)
 return [u,s].map(v=>v.map(t=>m(t*pow(a[0],99))))
}
let [c,d]=eg(a,b)
assert.deepEqual(add(mul(c,a),mul(d,b)),[1])
for(let [n,v] of Object.entries({A:a,B:b,C:c,D:d}))console.log('def '+n+' : List Nat := '+JSON.stringify(v))
`
new Function('require',s)(require)

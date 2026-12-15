const fs=require('fs')
let E=fs.readFileSync('orb383_14_0','utf8').trim().split('\n').slice(6).map(l=>l.split(' ').map(Number))
let v=JSON.parse(fs.readFileSync('m14v'+process.argv[2])).map(BigInt)
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
let code=seq(15,i=>seq(15-i,()=>Array(23).fill(0n)))
E.forEach(([a,b,c,d,e,f],i)=>{
 if(v[i])code[f][d][b]+=v[i]<<BigInt(320*a)
})
function enc(r){if(typeof r=='bigint')return (r<0n?'-0x':'0x')+(r<0n?-r:r).toString(16)
 while(r.length&&r.at(-1)==0n)r.pop()
 return '['+r.map(enc).join(',')+']'}
console.log('def v'+process.argv[2]+' : List (List (List Int)) := '+enc(code))

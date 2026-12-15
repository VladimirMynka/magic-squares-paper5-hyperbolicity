const fs=require('node:fs'),assert=require('node:assert/strict')
const text=fs.readFileSync(process.argv[2],"utf8")
const vals=s=>s.trim().split(/\s+/).map(Number)
function digits(t){
 assert(t.length%8==0)
 return t.match(/.{8}/g).reverse().map(k=>parseInt(k,16))
}
const tab=new Map(Array.from(text.matchAll(/^def (tab\d+_\d+) : Nat := 0x([0-9a-f]+)/gm),m=>[m[1],digits(m[2])]))
assert.equal(tab.size,675)
const rows=Array.from(text.matchAll(/^packRows \[(tab[^\]]+)\]/gm),m=>m[1].split(',').map(k=>tab.get(k))).flat()
assert.equal(rows.length,675)
assert(rows.every(r=>r.length==79))
assert.deepEqual(rows.flat(),vals(fs.readFileSync(process.argv[3],"utf8")))
for(let k of ["A","B"]){
 const block=text.split("def raw"+k+" : Nat :=")[1].split("\ndef ")[0]
 const coeffs=Array.from(block.matchAll(/0x([0-9a-f]+)/g),m=>digits(m[1])).reverse().flat()
 assert.deepEqual(coeffs,vals(fs.readFileSync(process.argv[4]+k,"utf8")))
}
console.log("53325 input residues and 60330 output residues agree")
const inp=fs.readFileSync(process.argv[5],"utf8").split('\n').slice(1).join('\n')
const data=JSON.parse(inp.replace(/: *(-?[0-9]+)(?=\s*[,}])/g,':"$1"')).tensors
const bias=67108763n<<42n
for(let k=0;k<25;k++){
 const block=text.split("def block"+k+" : List (List Nat) := ")[1].split("\ntheorem ")[0]
 let decoded=JSON.parse(block.replace(/0x([0-9a-f]+)/g,'"$1"'))
 assert.equal(decoded.length,9)
 decoded.forEach((v,i)=>{
 let w={}
 v.forEach((row,j)=>{
 for(let d=0;d<row.length;d+=20){
 let n=BigInt("0x"+row.slice(-20-d,d?-d:undefined))-bias
 if(n)w[[(k+j)%2+d/10,j]]=String(n)
 }
 })
 assert.deepEqual(w,data['pp_'+(1+i)][k])
 })
}
console.log("All 225 tensor coefficient arrays agree")

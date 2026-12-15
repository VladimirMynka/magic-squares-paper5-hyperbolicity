const fs=require("fs"),assert=require("node:assert/strict")
const src=fs.readFileSync(process.argv[2],"utf8").split("namespace Wave4L.Reflexive\n")[1]
const table=n=>JSON.parse(src.split('def '+n+' : ')[1].split(':= ')[1].split('\n')[0])
for(let [B,A,file] of [['B',['f','g'],'orb383_4_0'],['C',['h'],'orb495_4_0']]){
 let input=fs.readFileSync(file,"utf8").trim().split('\n').map(l=>l.split(' ').map(Number))
 assert.deepEqual(input.slice(1+input[0][3]),table(B))
 let vs=A.map(table)
 console.log(B,vs.map(v=>v.length))
}

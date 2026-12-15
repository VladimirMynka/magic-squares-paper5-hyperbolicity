const a = Array.from({length:32}, (_,i) =>
  Array.from({length:6}, (_,j) => (i>>j)&1 ? 1n : -1n))
function rank(I) {
  let m=I.map(i=>a[i].slice()), r=0
  for(let j=0;j<6;j++) {
    let i=m.findIndex((v,k)=>k>=r && v[j])
    if(i<0) continue
    ;[m[r],m[i]]=[m[i],m[r]]
    for(let k=r+1;k<m.length;k++)
      m[k]=m[k].map((v,l)=>v*m[r][j]-m[r][l]*m[k][j])
    r++
  }
  return r
}
function go(I) {
  if(I.length===7) throw Error(I.join())
  for(let j=I.at(-1)+1;j<32;j++) {
    if(I.some(i=>{
      let k=(i^j).toString(2).split("1").length-1
      return k<2 || k>4
    }) || rank([...I,j])>5) continue
    let ok=true
    for(let x of I) for(let y of I) if(x<y)
      for(let z of I) if(y<z && rank([x,y,z,j])<4) ok=false
    if(ok) go([...I,j])
  }
}
go([0])
console.log('none')

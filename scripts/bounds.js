const assert=require("node:assert/strict")
for(let d=2;d<=256;d++)assert(65537%d)
const A=2569n*2n**191n*8n**36n
assert(10n**36n<2n**127n&&A<2n**320n&&6n*72n*36n*A**3n<2n**1024n)
assert(2569n*2n*65537n**2n<2n**63n)
assert.equal(2*107*41,8774)
assert.equal(2*65*41+41**2,7011)
let forced=3**2+4**2
for(let [n,h,c,t] of [[3,14,1,843],[4,12,0,613],[1,10,6,637]]){
 const q=3*h-1-2*c
 assert.equal(82*c+Math.ceil(q*q/2),t)
 forced+=n*t
}
assert.equal(forced,5643);assert.equal(4800+7011-6168,forced)
assert.equal(2*34*14-14**2-(3*14**2+4*12**2+6**2)/2,156)
assert.equal(156*14,2*1092);assert.equal(4*34-2,134)
assert(8*134<=1092)

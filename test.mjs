import assert from 'node:assert/strict'
global.window={}
await import('./snapshot.js')
const {rows,sol}=window.feed
assert(sol.current_price>0)
assert(rows.length>0)
assert.equal(new Set(rows.map(x=>x.id)).size,rows.length)
for(const x of rows)assert([x.v,x.r,x.h].every(n=>n!=null&&Number.isFinite(+n)&&+n>=0))
const sum=a=>a.reduce((s,x)=>s+Number(x.v),0)
for(const floor of [10,100,1000,10000]){
 const below=rows.filter(x=>+x.r<floor*sol.current_price)
 const above=rows.filter(x=>+x.r>=floor*sol.current_price)
 assert(Math.abs(sum(rows)-sum(below)-sum(above))<0.001)
 console.log(floor,below.length,(100*sum(below)/sum(rows)).toFixed(1))
}

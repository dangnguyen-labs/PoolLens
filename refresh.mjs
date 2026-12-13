import {execFileSync} from 'node:child_process'
import {writeFileSync} from 'node:fs'
const get=url=>JSON.parse(execFileSync('curl',['-fsSL','--retry','2','--max-time','20',url],{encoding:'utf8'}))
const market='https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=solana'
const pools='https://api.geckoterminal.com/api/v2/networks/solana/pools'
const [sol]=get(market), data=get(pools).data
if(!(sol.current_price>0&&sol.total_volume>0&&Number.isFinite(sol.price_change_percentage_24h)&&data.length))throw Error('Incomplete feed')
const rows=data.map(({attributes:a,relationships:r})=>({name:a.name,id:a.address,dex:r.dex.data.id,v:a.volume_usd.h24,h:a.volume_usd.h1,r:a.reserve_in_usd,p:a.price_change_percentage.h24})).filter(x=>/^[a-zA-Z0-9]{32,44}$/.test(x.id)&&[x.v,x.r,x.h].every(n=>n!=null&&Number.isFinite(+n)&&+n>=0))
if(!rows.length)throw Error('Empty pool feed')
writeFileSync('snapshot.js','window.feed='+JSON.stringify({market,pools,at:new Date().toISOString(),sol,rows}))
console.log(rows.length,sol.last_updated)

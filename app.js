const $=id=>document.getElementById(id), {sol,rows,at,market,pools}=window.feed,price=sol.current_price
const money=n=>'$'+n.toLocaleString('en-US',{maximumFractionDigits:2}), pct=n=>n.toFixed(1)+'%', num=n=>n.toLocaleString('en-US',{maximumFractionDigits:2})
const relative=p=>p==null||sol.price_change_percentage_24h<=-100?null:100*((100+Number(p))/(100+sol.price_change_percentage_24h)-1)
const url=x=>'https://www.geckoterminal.com/solana/pools/'+x.id
let mode='all',view=[]
$('cg').href=market;$('gt').href=pools
$('time').textContent='POOL SNAPSHOT  /  '+at.slice(0,16).replace('T',' ')+' UTC'
if(Math.abs(Date.parse(at)-Date.parse(sol.last_updated))>900000)$('note').textContent='Feed timestamps differ by more than 15 minutes. Comparisons are approximate.'
const volume=a=>a.reduce((t,x)=>t+Number(x.v),0)
function draw(){
 const floor=+$('floor').value*price,below=x=>+x.r<floor,total=volume(rows),low=rows.filter(below),part=volume(low),ratio=total?100*part/total:0
 $('lead').textContent=low.length+' of '+rows.length+' pools now hold less than '+money(floor)+' in reserves. Together they accounted for '+pct(ratio)+' of this sample’s '+money(total)+' in 24h volume.'
 $('share').style.width=ratio+'%';$('low').textContent='Below floor  /  '+money(part);$('high').textContent='At or above  /  '+money(total-part)
 $('ref').textContent='CoinGecko  ·  SOL '+money(price)+'  /  24h '+pct(sol.price_change_percentage_24h)+'  /  '+sol.last_updated.slice(0,16).replace('T',' ')+' UTC'
 for(const k of ['all','thin','quiet'])$(k).setAttribute('aria-pressed',k===mode)
 view=rows.filter(x=>mode==='all'||(mode==='thin'?below(x):+x.h===0)).sort((a,b)=>b.v-a.v)
 $('count').textContent=view.length+' of '+rows.length+' pools shown'
 $('body').replaceChildren()
 for(const x of view){
 const tr=$('body').insertRow(),td=tr.insertCell(),a=document.createElement('a'),d=document.createElement('small')
 a.href=url(x);a.textContent=x.name;a.target='_blank';a.rel='noopener';d.textContent=x.dex+' · '+x.id.slice(0,6);td.append(a,d)
 const rel=relative(x.p)
 for(const val of [money(+x.v),money(+x.h),+x.r/price<0.01&&+x.r>0?'<0.01':num(+x.r/price),rel===null?'—':pct(rel),+x.r>0?num(+x.v/+x.r)+'×':'—'])tr.insertCell().textContent=val
 if(below(x))tr.cells[3].className='warn'
 }
 let first=view[0]
 $('brief').textContent=first?$('lead').textContent+'\n'+$(mode).textContent+' · '+view.length+' pools. '+first.name+' on '+first.dex+' leads this view with '+money(+first.v)+' traded over 24 hours and '+money(+first.h)+' over the last hour. Current reserves are '+money(+first.r)+'.\n'+url(first)+'\nThe time windows overlap. Check pool history before interpreting unusually high turnover.':'No pools match this filter.'
 $('csv').disabled=$('save').disabled=!first
}
function download(name,s){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([s],{type:'text/plain;charset=utf-8'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
const quote=x=>'"'+String(x).replace(/^(\s*[=+@-])/,"'$1").replaceAll('"','""')+'"'
$('csv').onclick=()=>download('pools.csv','timestamp,pool,venue,address,usd24h,usd1h,reserveUSD,solUSD,relativePct\r\n'+view.map(x=>[at,quote(x.name),quote(x.dex),x.id,+x.v,+x.h,+x.r,price,relative(x.p)].join(',')).join('\r\n'))
$('report').onclick=()=>$('panel').hidden=!$('panel').hidden
$('save').onclick=()=>download('pool-note.txt',at+'\n'+$('brief').textContent+'\nData provided by CoinGecko and GeckoTerminal\n'+market+'\n'+pools)
for(const k of ['all','thin','quiet'])$(k).onclick=()=>{mode=k;draw()}
$('floor').onchange=draw;draw()

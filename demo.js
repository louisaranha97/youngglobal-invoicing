// Preview pricing and a stand-in for the client portal API.
// Records live in sessionStorage: nothing leaves the browser, and closing the tab clears them.
function rates(n){return [Math.max(39900,125*n),74900+55*Math.max(0,n-1000),null]}
const setup=[500000,500000,500000]
const demoStore={
 all(){try{return JSON.parse(sessionStorage.getItem('yg-demo'))||[]}catch{return []}},
 save(list){sessionStorage.setItem('yg-demo',JSON.stringify(list))}
}
async function demoFetch(path,opts={}){
 const u=new URL(path,location.origin),b=JSON.parse(opts.body||'{}'),list=demoStore.all()
 const result=(value,ok=true)=>({ok,json:async()=>value})
 if(u.pathname==='/account')return result({email:'alex@example.com',records:[...list].reverse().map(d=>({id:d.id,ref:d.ref,company:encodeURIComponent(d.company),plan:d.i}))})
 if(u.pathname==='/requests'){
  const {company,erp,i,n}=b,id=String(list.length+1),ref='YG-DEMO-'+id
  list.push({company,erp,i,n,id,ref,stage:0,setupFils:setup[i],estimateFils:rates(n)[i]})
  demoStore.save(list)
  return result({id,ref})
 }
 const d=list.find(r=>r.id===u.searchParams.get('id'))
 if(!d||u.pathname!=='/portal')return result({},false)
 if(opts.method==='POST'){
  if(d.i===2||b.step!==d.stage||d.stage>=6)return result({},false)
  if([1,5].includes(b.step)&&!b.confirm||b.step===3&&b.field!=='customerTaxId'||b.step===4&&b.test!=='INV-0001')return result({},false)
  if(b.step===0)d.paid=new Date().toISOString()
  if(b.step===2)d.mode=b.mode
  d.stage++
  demoStore.save(list)
 }
 return result(d)
}
function navigateDemo(path){location.href='.'+path}

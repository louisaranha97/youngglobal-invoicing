const recordId=new URLSearchParams(location.search).get('id')
const view=document.querySelector('#content'),err=document.querySelector('#error')
const money=n=>'AED '+(n/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})
const steps=['Setup payment','Provider appointment','ERP connection','Field mapping','Invoice tests','Go-live review','Operations']
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const line=(label,value)=>'<div class="between"><span>'+label+'</span><b>'+esc(value)+'</b></div>'
async function api(method='GET',data,url='/portal?id='+encodeURIComponent(recordId||'')){
 const r=await demoFetch(url,{method,cache:'no-store',headers:{'Content-Type':'application/json'},body:data?JSON.stringify(data):undefined})
 if(!r.ok)throw Error('The update could not be saved. Refresh the page to load your latest step and try again.')
 return r.json()
}
async function run(button,fn){
 err.textContent='';if(button)button.disabled=true
 try{await fn()}catch(e){err.textContent=e.message}finally{if(button)button.disabled=false}
}
function render(d){
 if(!d){
 view.innerHTML='<article class="box"><span class="accent">ASP eInvoicing</span><h1>Your onboarding portal</h1><p>Follow a sample client from setup payment through to their first invoice. This walkthrough uses fictional data. No money or invoices are sent.</p><button class="btn" id="try">Explore a sample account →</button><p>Or select a subscription and use the demo form. Use My plans to resume before closing this tab.</p></article>'
 document.querySelector('#try').onclick=e=>run(e.target,async()=>{
 const created=await api('POST',{n:500,i:1,name:'Demo User',company:'Atlas Trading · Sample',email:'demo@example.com',erp:'Microsoft Dynamics / Sandbox'},'/requests')
 navigateDemo('/portal.html?id='+created.id)
 });return
 }
 const i=d.stage,company=esc(d.company),enterprise=d.i===2
 const facts=line('Plan',['Metered','Managed','Enterprise'][d.i])+line('ERP',d.erp)+line('Standard setup',money(d.setupFils))+line('Estimated monthly usage',d.n.toLocaleString()+' documents')+line('Monthly estimate',enterprise?'Custom quote':money(d.estimateFils))
 const receipt=d.paid?'<details><summary>Demo receipt · '+d.ref+'</summary>'+line('Simulated payment date',d.paid.slice(0,10))+line('Standard setup before VAT',money(d.setupFils))+'<p>Illustrative only. No funds collected.</p></details>':''
 const stages=[
 ['Review your order','The one-time setup covers one existing connection. Monthly usage is billed separately after launch. All prices exclude VAT.',facts,'Simulate AED 5,000 payment'],
 ['Confirm your provider','Your setup payment is recorded in this demo. Your authorised representative would complete the provider appointment in EmaraTax and the onboarding team would verify the company details.',line('Provider','Young Global Technologies L.L.C-FZ')+line('Accreditation','193284')+'<p><label><input name="confirm" type="checkbox" required> Simulate appointment and business verification</label></p>','Continue to connection'],
 ['Connect your ERP','Choose how your team would exchange data. This sandbox uses sample records and never asks for login credentials.',line('System',d.erp)+'<p><label>Connection method<select name="mode"><option>API</option><option>Middleware</option><option>File upload</option></select></label></p><small>Live availability depends on your ERP edition and integration review.</small>','Simulate connection'],
 ['Map the buyer’s tax ID','Your sample connection is ready. Choose the source field that should populate the buyer’s tax registration number.',line('Connection',d.mode)+line('Destination','Buyer TRN')+'<p><label>ERP source field<select name="field" required><option value="">Select a field</option><option>invoiceNumber</option><option>supplierTaxId</option><option>customerTaxId</option></select></label></p><small>Use the customer’s tax ID. The supplier’s TRN belongs to the seller.</small>','Validate sample mapping'],
 ['Test before launch','Run the sample invoice, credit note and rejection cases. These checks use local fixtures, without contacting Peppol or the FTA.',line('INV-0001','AED 10,000 + AED 500 VAT')+line('CN-0001','References INV-0001')+line('INV-0002','Missing buyer tax ID'),'Run three tests'],
 ['Approve the demo launch','Your team would review reconciliation, support ownership and live credentials before activating the production connection.',line('Invoice total','AED 10,500 · Passed')+line('Credit note reference','Matched')+line('Missing tax ID','Blocked as expected')+'<p><label><input name="confirm" type="checkbox" required> Approve the simulated go-live</label></p>','Open demo dashboard'],
 ['Your first exchange','Sample activity after onboarding. This dashboard is illustrative. No invoices have been submitted.',line('Connection',d.mode+' · Sandbox')+line('INV-0001','Delivered · AED 10,500')+line('Tax reporting','Sample acknowledgement')+line('INV-0002','Held for correction')+'<details><summary>Resolve the held invoice</summary><p>Correct the buyer’s TRN in your ERP, validate the updated invoice and resubmit it once.</p></details><details><summary>Subscription details</summary>'+facts+'</details>','']
 ]
 const [title,desc,body,action]=enterprise?['Enterprise enquiry saved','This demo records your request only. In a live onboarding, the sales team would confirm scope and issue a quote before checkout.',facts+'<p>For a live conversation, use the call link below.</p>','']:stages[i]
 view.innerHTML='<div class="accent">ASP eInvoicing &nbsp; / &nbsp; '+d.ref+'</div><h1>'+company+'</h1><small>Preview · No real payments, connections or regulatory submissions.</small><div class="layout"><aside class="box rail"><b>'+(enterprise?'Awaiting a quote':i===6?'Setup complete':i+' of 6 steps complete')+'</b><progress max="6" value="'+i+'"></progress><ol>'+steps.map((s,j)=>'<li aria-label="'+s+'" class="'+(j<i?'past':j===i&&!enterprise?'active':'')+'"><b>'+(j<i?'✓':j+1)+'</b><span>'+s+'</span></li>').join('')+'</ol></aside><article class="box"><div class="accent">'+(enterprise?'Sales review':steps[i])+'</div><h2>'+title+'</h2><p>'+desc+'</p><form>'+body+(action?'<button class="btn">'+action+' →</button>':'')+'</form>'+receipt+'</article></div><div class="bar"><small>Preview data stays in this tab and clears when you close it.</small><button id="exit">All subscriptions</button></div>'
 document.querySelector('#exit').onclick=()=>navigateDemo('/portal.html')
 view.querySelector('form').onsubmit=e=>{
 e.preventDefault();const form=e.currentTarget
 run(form.querySelector('button'),async()=>{
 const f=Object.fromEntries(new FormData(form))
 if(i===3&&f.field!=='customerTaxId')throw Error('Mapping needs attention. Choose customerTaxId for the buyer TRN.')
 if(i===4){
 const invoice={id:'INV-0001',net:10000,vat:500},credit={ref:'INV-0001'},invalid={customerTaxId:''}
 if(invoice.net+invoice.vat!==10500||credit.ref!==invoice.id||invalid.customerTaxId)throw Error('Sample check failed.')
 f.test=invoice.id
 }
 const next=await api('POST',{...f,step:i,confirm:f.confirm==='on'})
 render(next);window.scrollTo(0,0)
 })
 }
}
run(null,async()=>{
 if(recordId){
  const d=await api()
  if(d){render(d);return}
  err.textContent='That workspace is unavailable for this account.'
 }
 const a=await api('GET',undefined,'/account')
 if(!a.records.length){render(null);return}
 view.innerHTML='<div class="accent">Client portal · Demo</div><h1>My subscriptions</h1><p>'+esc(a.email)+'</p><article class="box">'+a.records.map(r=>'<a class="record" href="portal.html?id='+encodeURIComponent(r.id)+'"><span>'+esc(decodeURIComponent(r.company))+'<small>'+['Metered','Managed','Enterprise'][Number(r.plan)]+' · '+esc(r.ref)+'</small></span><b>Open ↗</b></a>').join('')+'<p>Choose a workspace to resume onboarding or review activity.</p><a class="btn" href="./#plans">Add subscription →</a></article>'
})

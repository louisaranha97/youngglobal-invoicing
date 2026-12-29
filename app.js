const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],motion=matchMedia('(prefers-reduced-motion: reduce)')
const data=[
[106,235,'Your ERP','Issue','Create the invoice','Your billing system sends invoice INV-0001 to YoungGlobal. The sample total is AED 10,500, including VAT.','M-23-17H23V12H-23ZM0 12V20M-10 20H10M-12-8H9M-12 0H3'],
[352,225,'YoungGlobal','Validate','Check the invoice','YoungGlobal checks the invoice data and prepares a structured eInvoice for the buyer’s provider.',''],
[548,85,'Buyer’s provider','Exchange','Exchange via Peppol','The buyer’s provider validates the eInvoice and sends a status message back to YoungGlobal.','M-22-9H22M12-19L22-9 12 1M22 10H-22M-12 0L-22 10-12 20'],
[708,235,'Buyer','Deliver','Deliver to the buyer','The buyer’s provider delivers the invoice in the agreed format so the buyer can process it in their system.','M-19 20V-19H7V20M7-6H20V20M-25 20H25M-11-10H-9M-2-10H0M-11-1H-9M-2-1H0M-11 8H-9M-2 8H0'],
[508,435,'FTA platform','Report','Report in parallel','Both providers report tax data to the FTA platform in this successful example. Reporting runs alongside delivery.','M-23-7L0-21 23-7ZM-22 19H22M-18 13H18M-15-2V12M-5-2V12M5-2V12M15-2V12']]
const routes=['M118 199H243','M383 199H484','M593 199H687','M305 273V390Q305 414 329 414H384','M537 248V390Q537 414 513 414H471']
$('#paths').innerHTML=`<defs>
<linearGradient id="front" x2="1" y2=".8"><stop stop-color="#535361"/><stop offset=".35" stop-color="#2c2c35"/><stop offset=".86" stop-color="#191920"/><stop offset="1" stop-color="#292932"/></linearGradient>
<linearGradient id="cap" x2="1" y2=".2"><stop stop-color="#888996"/><stop offset=".38" stop-color="#595966"/><stop offset="1" stop-color="#373743"/></linearGradient>
<linearGradient id="right" x2=".2" y2="1"><stop stop-color="#3a3946"/><stop offset="1" stop-color="#101015"/></linearGradient>
<linearGradient id="shine"><stop stop-color="#8946ff"/><stop offset=".36" stop-color="#ae83ff"/><stop offset=".74" stop-color="#69ebd1"/><stop offset="1" stop-color="#14ce99"/></linearGradient>
<mask id="yg" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="-55" y="-45" width="110" height="90"><image href="assets/initials.webp" x="-40" y="-25" width="80" height="50"/></mask>
<linearGradient id="lavender" x2=".7" y2="1"><stop stop-color="#e4d9ff"/><stop offset=".45" stop-color="#b398ff"/><stop offset="1" stop-color="#7e55d9"/></linearGradient>
<linearGradient id="lilacSide" x2=".25" y2="1"><stop stop-color="#ae8aef"/><stop offset="1" stop-color="#54319b"/></linearGradient>
<linearGradient id="lilacTop"><stop stop-color="#e7deff"/><stop offset="1" stop-color="#b7a1f7"/></linearGradient>
<g id="shell">
<path d="M-67-49 Q-67-57-60-60 L-27-76 Q-23-78-17-77 L60-61 Q68-59 68-50 V41 Q68 48 61 52 L29 72 Q25 75 17 74 L-60 58 Q-67 56-67 48Z" fill="url(#right)" stroke="#14141b"/>
<path d="M-65-56 Q-64-59-58-61 L-27-76 Q-23-78-17-77 L60-61 Q65-60 66-57 L25-35Z" fill="url(#cap)"/>
<path d="M26-34L66-56M31-28L63-46" stroke="#828290" stroke-width=".9"/>
<g transform="translate(-21 8) skewY(11)">
<rect x="-46" y="-57" width="94" height="114" rx="8" fill="url(#front)" stroke="#888997" stroke-width="1.2"/>
<rect x="-42" y="-53" width="86" height="106" rx="6" fill="none" stroke="#ffffff" stroke-opacity=".12"/>
<path d="M-9 43H9" stroke="#73737c" stroke-width="2" stroke-linecap="round"/></g>
<path d="M55 51V-37M59 48V-39M63 45V-41" stroke="#090910" stroke-width="1.5"/>
</g></defs>`+routes.map((d,i)=>`<path class="wire ${i>2?'report':''}" d="${d}"/><path class="energy" pathLength="100" stroke="${i?'#0cba92':'#8032fb'}" d="${d}"/><circle class="beam" r="5" fill="${i?'#08b386':'#8032fb'}"/>`).join('')
const lilac=$('#shell').cloneNode(true)
lilac.id='erpCube'
const recolour={'url(#right)':'url(#lilacSide)','url(#front)':'url(#lavender)','url(#cap)':'url(#lilacTop)','#14141b':'#967fc6','#090910':'#59409a','#888997':'#cbb8ff','#828290':'#e1d6ff'}
lilac.querySelectorAll('*').forEach(n=>{for(const k of ['fill','stroke']){let c=n.getAttribute(k);if(recolour[c])n.setAttribute(k,recolour[c])}})
$('#shell').after(lilac)
const pos=[[76,199],[305,199],[537,199],[747,199],[428,414]]
$('#nodes').innerHTML=data.map(([, ,name],i)=>{
 const [x,y]=pos[i],w=[0,0,178,166,178][i]
 const screen='<g transform="translate(-21 8) skewY(11)" stroke="#fff" stroke-linecap="round" fill="none" stroke-width="3"><rect x="-30" y="-25" width="61" height="42" rx="4"/><path d="M0 17V26M-13 26H13"/><path stroke="#422679" d="M-19-14H14M-19-5H3M-19 4H-8"/></g>'
 const logo='<g transform="translate(-20 7) skewY(11)"><image href="assets/initials.webp" x="-40" y="-25" width="80" height="50" style="filter:invert(1)"/><g mask="url(#yg)"><rect id="colour" x="-45" y="-30" width="90" height="60" fill="url(#shine)" opacity="0"/><rect id="flash" x="-55" y="-30" width="10" height="60" fill="white" opacity="0"/></g></g>'
 return `<g class="node" role="button" aria-label="Corner ${i+1}, ${name}" tabindex="0" transform="translate(${x} ${y})">
 <g class="block">${i<2?'<g transform="scale('+(i?1.24:.87)+')"><use href="#'+(i?'shell':'erpCube')+'"/>'+(i?logo:screen)+'</g>':'<image href="'+'assets/object'+i+'.webp'+'" width="'+w+'" height="'+w+'" x="'+(-w/2)+'" y="'+(-w/2)+'"/>'}</g>
 <g text-anchor="middle" transform="translate(0 ${i===4?91:-146})"><text class="number">0${i+1}</text><text y="1.23em">${name}</text><rect class="line" width="34" height="3" x="-17" y="38" rx="1.5"/></g></g>`
}).join('')

$('.steps').innerHTML=data.map((a,i)=>'<button><b>0'+(i+1)+'</b>'+a[3]+'</button>').join('')
const nodes=all('.node'),tabs=all('.steps button'),paths=all('.energy'),dots=all('.beam'),frame=$('.frame'),dialog=$('dialog')
let current=-1,playing=false,range=0,elapsed=0,stamp=0,raf=0,finished=false,burst=0
const clamp=x=>Math.min(1,Math.max(0,x))
function draw(t){
 let u=motion.matches ? .5 : t
 paths.forEach((p,i)=>{
 let run=current===4?i>=3:current===1?i<=1:i===Math.max(0,current-1)
 let f=current===1?(i===0?u*3:(u-.63)*2.7):u
 if(motion.matches)f=.5
 const a=clamp(f*9)*clamp((1-f)*8)*Number(run)
 p.style.opacity=dots[i].style.opacity=a
 p.style.strokeDashoffset=25-clamp(f)*100
 let pt=p.getPointAtLength(clamp(f)*p.getTotalLength())
 dots[i].setAttribute('cx',pt.x);dots[i].setAttribute('cy',pt.y)
 })
 const intensity=!motion.matches&&current===1?clamp((u-.26)*7)*clamp((.83-u)*6):0
 $('#colour').setAttribute('opacity',intensity)
 $('#flash').setAttribute('opacity',motion.matches?0:intensity*.18)
 $('#flash').setAttribute('x',-55+110*clamp((u-.26)*2.25))
 tabs.forEach((el,i)=>el.style.setProperty('--pct',(i<current?100:i===current?Math.max(12,t*100):0)+'%'))
}
function pulse(){
 cancelAnimationFrame(burst)
 if(playing||motion.matches){draw(0);return}
 let start=performance.now()
 function cycle(now){if(playing)return;let t=clamp((now-start)/(current===1?2500:1450));draw(t);if(t<1)burst=requestAnimationFrame(cycle)}
 burst=requestAnimationFrame(cycle)
}

function show(i){
 if(i===current)return
 current=i;elapsed=0;finished=false
 $('.meta').textContent='Corner 0'+(i+1)+' / 05'
 $('.info h2').textContent=data[i][4];$('.info p').textContent=data[i][5]
 if(!motion.matches)$('.info').animate([{opacity:.4,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260})
 nodes.forEach((n,j)=>{n.classList.toggle('active',i===j);n.classList.toggle('done',j<i);tabs[j].classList.toggle('done',j<i);n.setAttribute('aria-pressed',i===j);if(i===j)tabs[j].setAttribute('aria-current','step');else tabs[j].removeAttribute('aria-current')})
 pulse();label()
}
function label(){$('#play').innerHTML=playing?'Ⅱ &nbsp; Pause':finished?'↻ &nbsp; Replay':'<svg width="13" height="14" viewBox="0 0 13 14"><path fill="currentColor" d="M1 0L13 7 1 14Z"/></svg> Play flow'}
function pause(){playing=false;cancelAnimationFrame(raf);label()}
function go(i,auto=false){
 if(!auto)pause();if(i===current&&!auto){pulse();return}
 i=(i+5)%5;show(i)
 $('.brand').classList.toggle('compact',scrollY>38);if(range)window.scrollTo(0,Math.round(originY()+range*i/4))
}
function tick(now){
 if(!playing)return
 elapsed+=Math.min(80,now-stamp);stamp=now
 draw(Math.min(1,elapsed/3000))
 if(elapsed>=3000){
 if(current===4){finished=true;pause();return}
 go(current+1,true)
 }
 raf=requestAnimationFrame(tick)
}
$('#play').onclick=()=>{if(playing)return pause();if(finished)go(0);cancelAnimationFrame(burst);playing=true;label();stamp=performance.now();raf=requestAnimationFrame(tick)}
$('#prev').onclick=()=>go(current-1);$('#next').onclick=()=>go(current+1)
const originY=()=>$('main').offsetTop-$('header').offsetHeight
$('.brand').onclick=()=>{pause();show(0);window.scrollTo(0,0)}
nodes.forEach((n,i)=>{tabs[i].onclick=n.onclick=()=>go(i);n.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();go(i)}}})
addEventListener('keydown',e=>{if(dialog.open||document.activeElement.closest('#plans')||scrollY<originY()-60||scrollY>originY()+range+frame.offsetHeight-60||e.target.matches("input,select,textarea"))return;if(e.key==='ArrowRight')go(current+1);if(e.key==='ArrowLeft')go(current-1)})
function sync(){
 $('.brand').classList.toggle('compact',scrollY>38)
 if(!range)return
 let h=Math.max(0,Math.min(4,4*(scrollY-originY())/range)),i=Math.round(h)
 if(i!==current){pause();show(i)}
 
}
function size(){
 layoutMap();const tall=innerWidth<=900||frame.offsetHeight+$('header').offsetHeight>innerHeight+2
 $('main').style.height=tall?'auto':'305svh'
 frame.style.position=tall?'relative':'sticky'
 range=tall?0:$('main').offsetHeight-frame.offsetHeight
 $('.hint span').textContent=innerWidth<=760?'Swipe or tap a corner':tall?'Select a corner':'↓ Scroll or select a corner'
 
 sync()
}

const compactMap=matchMedia('(max-width:760px)')
function layoutMap(){
 const phone=compactMap.matches
 const xy=phone?[[66,76],[282,76],[282,206],[66,206],[175,306]]:pos
 const wires=phone?['M88 76H242','M292 112V119Q292 128 302 128H336Q346 128 346 140V196Q346 206 336 206H308','M253 206H94','M275 113V124Q275 134 264 134H197Q178 134 178 148V196C166 196 166 216 178 216V270','M280 228V288Q280 306 262 306H207']:routes
 $('.map>svg').setAttribute('viewBox',phone?'0 0 350 372':'-15 -8 850 582')
 nodes.forEach((node,i)=>{
 const [x,y]=xy[i]
 node.setAttribute('transform','translate('+x+' '+y+')')
 node.firstElementChild.setAttribute('transform',phone?'scale(.49)':'scale(1)')
 const tag=node.lastElementChild
 tag.setAttribute('transform','translate(0 '+(phone?[-51,-51,-48,-48,48][i]:i===4?91:-146)+')')
 tag.children[1].textContent=(phone?'0'+(i+1)+'  ':'')+data[i][2]
 tag.children[1].setAttribute('y',phone?0:'1.23em')
 })
 all('.wire').forEach((el,i)=>{el.setAttribute('d',wires[i]);paths[i].setAttribute('d',wires[i])})
}
let startX,startY
$('.map').addEventListener('touchstart',e=>{startX=e.touches[0].clientX;startY=e.touches[0].clientY},{passive:true})
$('.map').addEventListener('touchend',e=>{const x=e.changedTouches[0].clientX-startX,y=e.changedTouches[0].clientY-startY;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*2)go(current+(x<0?1:-1))},{passive:true})
show(0);size();document.fonts.ready.then(size);addEventListener('resize',size);addEventListener('scroll',sync,{passive:true})
for(const event of ['wheel','touchmove'])addEventListener(event,()=>{if(playing)pause()},{passive:true})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
const count=$('#count'),slider=$('#slider'),erp=$('#erp'),names=['Metered','Managed','Enterprise']
const money=c=>'AED '+(c/100).toLocaleString('en-US',{maximumFractionDigits:2})
const notes=['Choose a vendor to see what needs checking. We confirm compatibility before quoting setup.','Confirm S/4HANA or ECC and available billing interfaces with your SAP team.','Identify Fusion or E-Business Suite and confirm Receivables access.','Confirm Business Central or Finance and the legal entities in scope.','Check account permissions and SuiteTalk access.','Check your hosting model, installed modules and external API rights.','Confirm your Zoho application, organisation and API limits.','Confirm Online or Desktop and your integration permissions.','Share your Sage product, version and available export methods.','Share API documentation and a redacted invoice schema for a mapping review.','We need to check this vendor. Ask for its API documentation or export specification.']
function fit(){
 const i=erp.selectedIndex
 $('#fit').innerHTML=(i?'<b>'+(i===10?'Vendor review needed':i===9?'Custom integration review':'Integration service listed')+'</b><br>':'')+notes[i]+(i?' We’ll verify the connector and any third-party fees before activation.':'')
}
let plan=0,chosen=false
function update(choose=true){
 let n=count.valueAsNumber,valid=count.validity.valid&&Number.isInteger(n)
 $('#start').disabled=!valid
 let prices=rates(n),totals=prices.slice(0,2).map((v,i)=>12*v+setup[i]),best=totals[0]<=totals[1]?0:1
 if(valid&&choose&&!chosen)plan=n>=10000||erp.selectedIndex>=9?2:best
 if(valid)slider.value=Math.min(n,10000)
 all('[data-p]').forEach((b,i)=>{b.setAttribute('aria-pressed',plan===i);if(i<2)b.querySelector('strong').textContent=valid?money(prices[i])+' / mo':'—'})
 $('#advice').textContent=valid?(n>=10000||erp.selectedIndex>=9?'We recommend scoping a custom quote. ':'')+names[best]+' costs '+money(Math.abs(totals[0]-totals[1]))+' less in year one at this volume, including standard setup.':'Enter 1 to 1,000,000 whole invoices.'
 if(valid&&plan===1)$('#advice').textContent=prices[1]===prices[0]?'Managed includes specialist support at the same monthly cost as Metered.':'Managed costs '+money(Math.abs(prices[1]-prices[0]))+(prices[1]>prices[0]?' more':' less')+' per month than Metered at this volume. Includes priority triage and a monthly reconciliation review.'
 $('#calc').innerHTML=!valid?'':plan===2?'AED 5,000 standard setup. We’ll quote volume, bespoke integration and support separately.':'<b>'+money(prices[plan])+' monthly + '+money(setup[plan])+' setup</b>'+money(totals[plan])+' in year one · '+money(prices[plan]/n)+' per document on average before setup'
 $('#start').textContent=plan===2?'Discuss enterprise pricing ↗':'Continue with '+names[plan]+' ↗'
}
all('[data-n]').forEach(b=>b.onclick=()=>{count.value=b.dataset.n;update()})
all('[data-p]').forEach((b,i)=>b.onclick=()=>{chosen=true;plan=i;update(false)})
slider.oninput=()=>{count.value=slider.value;update()};count.oninput=()=>update();erp.onchange=()=>{fit();update()};fit();update()
$('.pricing').onclick=()=>pause()
function openForm(i){
 pause()
 let n=count.valueAsNumber
 if(!count.validity.valid||!n)n=500
 const enterprise=i===2
 $('#details').innerHTML='<div class="meta">Preview</div><h2>'+names[i]+'</h2><p>'+n.toLocaleString('en-US')+' invoices / month · '+(enterprise?'Custom quote + AED 5,000 standard setup':money(rates(n)[i])+' monthly + '+money(setup[i])+' setup, before VAT')+'</p><form><label>ERP system<select required name="vendor">'+erp.innerHTML+'</select></label><label>Edition or vendor name<input name="edition" maxlength="68" placeholder="e.g. Business Central online"></label><label>Full name<input required name="name" autocomplete="name" maxlength="90"></label><label>Work email<input type="email" required name="email" autocomplete="email" maxlength="180"></label><label>Phone number (optional)<input type="tel" name="phone" autocomplete="tel" placeholder="+971 50 000 0000" pattern="[+0-9 \\(\\)\\-]{7,22}" maxlength="22"></label><label>Company<input required name="company" maxlength="120" autocomplete="organization"></label><label>Annual revenue (optional)<select name="revenue"><option value="">Select</option><option>Under AED 50 million</option><option>AED 50 million or more</option><option>Unsure</option></select></label><label>ASP appointment (optional)<select name="appointment"><option value="">Select</option><option>Selecting a provider</option><option>Already appointed</option><option>Unsure</option></select></label><label>Your role (optional)<select name="role"><option value="">Select</option><option>Decision maker</option><option>Evaluating options</option><option>ERP partner</option><option>Other</option></select></label><small>Use test details. This preview keeps them in this browser tab only. Nothing is sent to YoungGlobal and no payment is taken.</small><p role="status"></p><button class="solid">'+(enterprise?'Save enterprise enquiry':'Continue to demo checkout')+' ↗</button></form><a class="phone" href="tel:+971556890505">Call YoungGlobal · +971 55 689 0505</a>'
 dialog.setAttribute('aria-label',names[i]);dialog.showModal()
 const form=$('form'),vendor=form.elements.vendor;vendor.value=erp.value
 vendor.onchange=()=>form.elements.edition.required=vendor.selectedIndex>=9;vendor.onchange()
 form.onsubmit=async e=>{
  e.preventDefault();const btn=form.querySelector('button');btn.disabled=true
  const f=Object.fromEntries(new FormData(form))
  const body=JSON.stringify({...f,erp:[f.vendor,f.edition.trim()].filter(Boolean).join(' / '),n,i})
  try{
   const res=await demoFetch('/requests',{method:'POST',headers:{'Content-Type':'application/json'},body})
   if(!res.ok)throw Error()
   const result=await res.json()
   navigateDemo('/portal.html?id='+encodeURIComponent(result.id))
  }catch{form.querySelector('[role=status]').textContent='Could not save. Check the form and try again.';btn.disabled=false}
 }
}
function enter(i){
 const q=new URLSearchParams({plan:i,n:count.valueAsNumber||500,erp:erp.selectedIndex})
 navigateDemo('/signin.html?'+q)
}
$('#start').onclick=()=>enter(plan)
$('#contact').onclick=()=>enter(2)
;(()=>{
const menu=$('#menu'),nav=$('#global'),services=nav.querySelector('details')
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');services.open=false}
menu.onclick=()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open')))
document.addEventListener('click',e=>{if(e.target.closest('a')||!e.target.closest('header'))closeMenu()})
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()})
const ns='http://www.w3.org/2000/svg'
for(let i=0;i<78;i++){
 const t=i/77,line=document.createElementNS(ns,'path')
 line.setAttribute('d','M-100 '+(790-175*t)+' C520 '+(970-320*t)+' 692 '+(240+610*t)+' 1030 '+(362+90*t)+' S1370 '+(210-490*t)+' 1600 '+(116+65*t))
 line.setAttribute('stroke-opacity',String(.12+.6*t**6))
 line.setAttribute('stroke-width',i===77?2:.85)
 $('#strands').append(line)
}
const stack=$('.stack')
$('#studio').onpointermove=e=>{if(motion.matches||e.pointerType!=='mouse')return
 stack.style.setProperty('--rx',(8-7*e.clientY/innerHeight)+'deg')
 stack.style.setProperty('--ry',(-17+10*e.clientX/innerWidth)+'deg')}
addEventListener('scroll',()=>{if(!motion.matches&&scrollY<innerHeight*1.5)stack.style.setProperty('--lift',-scrollY*.09+'px')},{passive:true})
let step=0
const steps=[['Missing','One field needs attention','Check the buyer’s tax number before sending.','Use sample ERP record →'],['100 ••• ••• ••• 117','Record matched','The sample ERP record supplied the missing TRN. Run the invoice checks again.','Validate sample →'],['100 ••• ••• ••• 117','Ready for exchange','Sample checks passed. Follow INV-0001 from the seller to the buyer.','Play the exchange →']]
$('#resolve').onclick=()=>{
 if(step===2){
  pause();show(0);$('#exchange').scrollIntoView()
  if(!motion.matches)$('#play').click()
 }
 step=(step+1)%3
 ;['trn','progress','explain','resolve'].forEach((id,i)=>$('#'+id).textContent=steps[step][i])
 $('#paper').classList.toggle('ok',step>0)
 if(!motion.matches)$('.scanner').animate([{top:'0%',opacity:0},{opacity:1,offset:.35},{top:'100%',opacity:0}],{duration:800})
}
const examples=['INV-0001 is missing a buyer TRN. A specialist checks the validation message and identifies the buyer record your team needs to review.','Your team confirms the TRN and corrects the ERP record. A specialist helps you rerun the checks and confirm delivery.','Compare your ERP export with delivery records. Review any missing confirmations or duplicates with a specialist and agree who will follow up.']
const buttons=all('#cases button')
buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(a=>a.setAttribute('aria-pressed',String(a===b)));$('#example').textContent=examples[i]})
buttons[0].click()
$('#managedPick').onclick=()=>{pause();chosen=true;plan=1;update(false);$('#plans').scrollIntoView()}
})()
dialog.querySelector('.circle').onclick=()=>dialog.close()
// Deadlines. Dates: Ministerial Decision 244 of 2025, Article 5, as amended by Decision 66 of 2026.
;(()=>{
const DAY=864e5,start=Date.UTC(2026,9,1),end=Date.UTC(2027,9,31)
const plan=[[Date.UTC(2026,9,30),Date.UTC(2027,0,1)],[Date.UTC(2027,2,31),Date.UTC(2027,6,1)],[Date.UTC(2027,2,31),Date.UTC(2027,9,1)]]
// Count whole days on the UAE calendar (UTC+4), wherever the visitor is.
const today=Math.floor((Date.now()+4*36e5)/DAY)*DAY
const at=t=>100*(t-start)/(end-start)+'%'
const long=t=>new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'})
const lanes=all('.lane'),axis=$('.axis')
for(const [y,m,name] of [[2026,9,'Oct 2026'],[2027,0,'Jan 2027'],[2027,3,'Apr'],[2027,6,'Jul'],[2027,9,'Oct']]){
 const t=Date.UTC(y,m,1);if(Math.abs(t-today)<(innerWidth<=800?100:34)*DAY)continue
 const s=document.createElement('span');s.className='month';s.textContent=name;s.style.left=at(t);axis.append(s)
}
const inRange=today>=start&&today<=end
if(inRange){const s=document.createElement('span');s.className='now';s.textContent='Today';s.style.left=at(today);axis.append(s)}
$('.lanes').style.setProperty('--now',inRange?at(today):'-9999px')
lanes.forEach((lane,i)=>{
 const bar=document.createElement('i');bar.className='bar';bar.style.setProperty('--from',at(plan[i][0]));bar.style.setProperty('--to',at(plan[i][1]))
 lane.querySelector('.track').append(bar);lane.onclick=()=>pick(i)
})
function state(el,t){
 const n=Math.round((t-today)/DAY),d=Math.abs(n)+(Math.abs(n)===1?' day':' days')
 el.textContent=n>0?d+' left':n===0?'Today':'Passed '+d+' ago'
 el.className=n<=0?'late':'';return n
}
function pick(i){
 lanes.forEach((l,j)=>l.setAttribute('aria-pressed',String(i===j)))
 $('#appointDate').textContent=long(plan[i][0]);$('#liveDate').textContent=long(plan[i][1])
 const a=state($('#appointState'),plan[i][0]),b=state($('#liveState'),plan[i][1])
 $('#nextText').textContent=a>=0?'Use the time to appoint a provider, connect your ERP and test real invoice cases before you go live.':b>0?'If you haven’t appointed a provider, do that first. Penalties can apply once the deadline has passed.':'Both dates have passed. If you aren’t live yet, appoint a provider now: penalties can build up each month.'
}
pick(0)
})()
// Return from sign-in with a chosen plan, or clear the preview.
;(()=>{
const q=new URLSearchParams(location.search)
if(q.has('reset')){sessionStorage.removeItem('yg-demo');history.replaceState(null,'','./');return}
if(!q.has('checkout'))return
const i=Number(q.get('plan')),n=Number(q.get('n')),e=Number(q.get('erp'))
history.replaceState(null,'','./#plans')
if(![0,1,2].includes(i)||!Number.isInteger(n)||n<1||n>1e6||!Number.isInteger(e)||e<0||e>10)return
count.value=n;erp.selectedIndex=e;chosen=true;plan=i;fit();update(false)
$('#plans').scrollIntoView();openForm(i)
})()

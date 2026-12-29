const params=new URLSearchParams(location.search),i=Number(params.get('plan')),n=Number(params.get('n')),e=Number(params.get('erp'))
const buying=params.has('plan')&&[0,1,2].includes(i)&&Number.isInteger(n)&&n>=1&&n<=1e6&&Number.isInteger(e)&&e>=0&&e<=10
const to=buying?'./?checkout=1&plan='+i+'&n='+n+'&erp='+e:'portal.html'
const $=s=>document.querySelector(s)
if(buying){
 $('#intro').textContent='Continue with the sample account. Your plan and volume will carry over.'
 $('#order').hidden=false
 $('#order').textContent=['Metered','Managed','Enterprise'][i]+' · '+n.toLocaleString('en-US')+' documents/month · '+(i===2?'Custom quote':'AED '+(rates(n)[i]/100).toLocaleString('en-US')+'/month')+' + AED 5,000 standard setup before VAT'
}
$('#auth').href=to
demoFetch('/account',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(a=>{
 if(!a){$('#who').textContent='';return}
 $('#who').textContent='Sample account · '+a.email
 $('#out').hidden=false
 $('#auth').href=to
 $('#auth').textContent=buying?'Continue to '+(i===2?'enquiry':'checkout')+' →':'Open client portal →'
}).catch(()=>$('#who').textContent='Please sign in to continue.')

const services=[
{cat:'web',icon:'▦',title:'Website development',desc:'Make your business easy to discover, understand and contact.',items:['Business & corporate websites','Landing pages & digital catalogues','Website maintenance & upgrades']},
{cat:'web',icon:'▤',title:'E-commerce & dealer portals',desc:'Create practical online buying and ordering experiences.',items:['Online stores & product catalogues','Distributor & retailer portals','Order and status tracking']},
{cat:'web',icon:'⌘',title:'Custom software & billing',desc:'Turn manual business processes into purpose-built software.',items:['Billing & invoicing applications','Inventory & order management','Custom web applications']},
{cat:'growth',icon:'◎',title:'B2B lead generation',desc:'Identify business prospects and support a structured sales pipeline.',items:['Distributor & retailer prospect research','Lead capture & qualification workflows','Enquiry and follow-up tracking']},
{cat:'growth',icon:'⌕',title:'SEO & local visibility',desc:'Improve discoverability through a stronger search presence.',items:['Website SEO & technical audits','Local search optimisation','Eligible Google Business Profile setup']},
{cat:'growth',icon:'↗',title:'Paid advertising',desc:'Connect relevant audiences with focused campaigns and measurable objectives.',items:['Google Ads & Meta Ads management','Campaign landing pages & ad strategy','Reporting and performance optimisation']},
{cat:'automation',icon:'⌁',title:'WhatsApp & business automation',desc:'Reduce repetitive work and simplify customer interactions.',items:['WhatsApp Business setup & catalogues','Order enquiries & automated workflows','Reminders and follow-up processes']},
{cat:'automation',icon:'◫',title:'CRM & sales systems',desc:'Give your team an organised view of customers and opportunities.',items:['CRM implementation & configuration','Lead pipeline and sales tracking','Customer data and workflow integration']},
{cat:'automation',icon:'▥',title:'Analytics & dashboards',desc:'Turn business data into useful, accessible information.',items:['Sales & operations dashboards','Reporting and business insights','Data consolidation & visualisation']},
{cat:'automation',icon:'✳',title:'AI & process automation',desc:'Explore targeted automation for time-consuming tasks.',items:['Workflow discovery & process mapping','AI-assisted business tools','System integrations and task automation']},
{cat:'growth',icon:'◇',title:'Digital strategy & consulting',desc:'Identify the digital initiatives that fit your goals and priorities.',items:['Digital presence audits','Business growth planning','Technology and transformation consulting']},
{cat:'growth',icon:'◩',title:'Brand & creative support',desc:'Support your digital identity with scoped creative projects.',items:['Logo and brand identity coordination','Product brochures & packaging design','Creative production through suitable partners']}
];
const grid=document.querySelector('#service-grid');const filters=[...document.querySelectorAll('[data-filter]')];function render(cat){grid.innerHTML='';services.filter(s=>cat==='all'||s.cat===cat).forEach(s=>{const a=document.createElement('article');a.className='service-card';a.innerHTML='<div class="service-icon" aria-hidden="true">'+s.icon+'</div><h3>'+s.title+'</h3><p>'+s.desc+'</p><ul>'+s.items.map(i=>'<li>'+i+'</li>').join('')+'</ul><button type="button" class="card-link">Discuss this service</button>';a.querySelector('button').addEventListener('click',()=>{document.querySelector('#interest').value=s.cat==='web'?'Website & software':s.cat==='growth'?'Digital marketing & lead generation':'Automation & CRM';const msg=document.querySelector('#message');if(!msg.value.trim())msg.value='I would like to discuss '+s.title.toLowerCase()+' for my business.';document.querySelector('#contact').scrollIntoView({behavior:'smooth'});document.querySelector('#name').focus({preventScroll:true});});grid.append(a)})}render('all');filters.forEach(b=>b.addEventListener('click',()=>{filters.forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});render(b.dataset.filter)}));const menu=document.querySelector('#menu'),links=document.querySelector('#navlinks');menu.addEventListener('click',()=>{const o=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(o))});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menu.setAttribute('aria-expanded','false')}));const form=document.querySelector('#contact-form');function enquiry(){return 'Hello GrowthMesh, I would like to discuss a project.\n\nName: '+document.querySelector('#name').value+'\nBusiness: '+(document.querySelector('#company').value||'Not provided')+'\nInterested in: '+document.querySelector('#interest').value+'\nProject: '+document.querySelector('#message').value}form.addEventListener('submit',e=>{e.preventDefault();window.open('https://wa.me/919704688808?text='+encodeURIComponent(enquiry()),'_blank','noopener,noreferrer')});const enquiryEmail='Bunny@growthmesh.in';
const enquirySubject='GrowthMesh project enquiry';
const emailButton=document.querySelector('#email-enquiry');
const emailOptions=document.querySelector('#email-options');
const emailStatus=document.querySelector('#email-status');
const emailFallback=document.querySelector('#email-copy-fallback');
function updateEmailLinks(){
  const subject=encodeURIComponent(enquirySubject);
  const body=encodeURIComponent(enquiry());
  const to=encodeURIComponent(enquiryEmail);
  document.querySelector('#email-gmail').href='https://mail.google.com/mail/?view=cm&fs=1&to='+to+'&su='+subject+'&body='+body;
  document.querySelector('#email-outlook').href='https://outlook.live.com/mail/0/deeplink/compose?to='+to+'&subject='+subject+'&body='+body;
  document.querySelector('#email-default').href='mailto:'+enquiryEmail+'?subject='+subject+'&body='+body;
}
emailButton.addEventListener('click',()=>{
  if(!form.reportValidity()) return;
  updateEmailLinks();
  emailOptions.hidden=false;
  emailButton.setAttribute('aria-expanded','true');
  emailStatus.textContent='';
  emailFallback.hidden=true;
  document.querySelector('#email-gmail').focus();
});
form.addEventListener('input',()=>{if(!emailOptions.hidden)updateEmailLinks()});
form.addEventListener('change',()=>{if(!emailOptions.hidden)updateEmailLinks()});
for(const id of ['email-gmail','email-outlook','email-default']){
  document.querySelector('#'+id).addEventListener('click',event=>{
    if(!form.reportValidity()){event.preventDefault();return}
    updateEmailLinks();
  });
}
document.querySelector('#email-copy').addEventListener('click',async()=>{
  if(!form.reportValidity())return;
  const message='To: '+enquiryEmail+'\nSubject: '+enquirySubject+'\n\n'+enquiry();
  try{
    if(!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText(message);
    emailStatus.textContent='Enquiry copied. Paste it into your email service.';
    emailFallback.hidden=true;
  }catch{
    emailFallback.hidden=false;
    emailFallback.value=message;
    emailFallback.focus();
    emailFallback.select();
    emailStatus.textContent='Select and copy the enquiry below.';
  }
});
document.querySelector('#year').textContent=new Date().getFullYear();

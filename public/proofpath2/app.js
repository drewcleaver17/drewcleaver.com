import {home,demo,info,sample,prices,workspace,billing,review} from './tour.js?v=2.1'
const main=document.querySelector('main'),head=document.querySelector('header'),foot=document.querySelector('footer')
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
export const date=x=>new Date(x).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})
export const go=x=>location.hash==='#'+x?route():location.hash=x
export const icons={
 brief:'M3 7h18v13H3zM9 7V4h6v3M3 12q9 4 18 0M12 12v3',
 arrow:'M4 12h16m-7-7 7 7-7 7',menu:'M2 8h20M2 16h20',close:'M5 5l14 14M19 5 5 19',check:'m4 12 5 5L20 6',play:'M6 4l13 8-13 8Z',
 doc:'M5 3h10l4 4v14H5ZM14 3v5h5M8 12h8M8 16h6',
 mail:'M3 5h18v14H3ZM3 6l9 7 9-7',user:'M4 21v-3q0-5 8-5t8 5v3M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 spark:'M10 3Q10 12 2 12Q10 12 10 21Q10 12 18 12Q10 12 10 3ZM19 2v6M16 5h6',
 edit:'M14 5l5 5M4 15 17 2l5 5L9 20l-6 1ZM12 21h9',
 verify:'M12 2 4 5v6q0 7 8 11 8-4 8-11V5ZM8 11l3 3 5-6',
 timeline:'M5 3v18M5 12h7M14 6h7M14 18h7M2 6h6M2 18h6',
 print:'M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6ZM17 11h1',
 add:'M12 4v16M4 12h16',copy:'M8 8h12v13H8zM4 16V3h11',
 time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
 chat:'M3 3h18v14H9l-6 4ZM7 8h10M7 12h7'
}
export const icon=(name,size=20)=>`<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`
export const btn=(url,text,style='',symbol)=>`<a class="btn ${style}" href="#${url}">${text}${symbol?icon(symbol==='play'?'arrow':symbol,17):''}</a>`
export const print=()=>'<button class="btn secondary noprint" data-print>'+icon('print',18)+'Print / PDF</button><button class="btn secondary noprint" data-export>Save HTML</button>'
export function fail(el,e){
 const t=el.querySelector('.error')||el.appendChild(document.createElement('p'))
 t.className='error';t.setAttribute('role','alert');t.textContent=e.message;t.scrollIntoView({block:'nearest'})
}
export function form(el,id,cb){
 const f=el.querySelector(id);if(!f)return
 f.onsubmit=async ev=>{
   ev.preventDefault();if(f.dataset.busy)return
   const b=ev.submitter
   f.dataset.busy='1'
   if(b)b.disabled=true
   try{await cb(Object.fromEntries(new FormData(f)),f,b)}
   catch(e){fail(f,e)}
   finally{delete f.dataset.busy;if(b)b.disabled=false}
 }
}
const brand=`<a href="#home" class="brand" aria-label="ProofPath home"><img src="/proofpath2/mark.svg?v=2.1" width="36" height="36" alt="">ProofPath</a>`
function chrome(where){
 const working=['workspace','review','billing'].includes(where)
 let nav=working?[['workspace','Assessments'],['sample','Sample report'],['pricing','Pilot pricing']]:[['method','How it works'],['sample','Sample report'],['pricing','Pricing']]
 const links=nav.map(([x,label])=>`<a href="#${x}" ${x===where?'aria-current="page"':''}>${label}</a>`).join('')
 head.innerHTML=`<div class="concept"><strong>Interactive concept</strong>AI replies and checkout are simulated. No sign-up or payment.</div><div class="wrap headrow">${brand}<nav aria-label="Main" id="nav">${links}</nav>${working?btn('home','Overview','secondary'):btn('workspace','Employer view','secondary','brief')}<button class="mobile-menu" aria-label="Menu" aria-expanded="false" aria-controls="nav">${icon('menu',23)}${icon('close',23)}</button></div>`
 const toggle=head.querySelector('button')
 const menu=head.querySelector('nav')
 function showMenu(open){
   menu.classList.toggle('is-open',open)
   toggle.setAttribute('aria-expanded',String(open))
 }
 toggle.onclick=()=>{
   const open=!menu.classList.contains('is-open')
   showMenu(open)
   if(open)menu.querySelector('a')?.focus({preventScroll:true})
 }
 head.onkeydown=e=>{
   if(e.key==='Escape'&&menu.classList.contains('is-open')){
     showMenu(false)
     toggle.focus()
   }
 }
 head.onfocusout=e=>{if(e.relatedTarget&&!head.contains(e.relatedTarget))showMenu(false)}
 foot.innerHTML=`<div class="wrap footrow"><span>ProofPath &nbsp; / &nbsp; A concept by <a href="/">Drew Cleaver</a></span><nav aria-label="More information"><a href="#candidate">For participants</a><a href="#method">Methodology</a><a href="#access">Accessibility</a><a href="#privacy">Privacy</a><a href="#pricing">Pilot terms</a></nav></div>`
}
async function route(){
 let where=location.hash.slice(1)
 if(!['home','workspace','demo','review','sample','billing','pricing','access','privacy','candidate','method'].includes(where))where='home'
 const root=document.createElement('div')
 main.replaceChildren(root);root.className='wrap view'
 window.scrollTo(0,0);chrome(where);document.body.dataset.page=where
 main.focus({preventScroll:true})
 document.title=where==='home'?'ProofPath — See how people work with AI':({sample:'Sample report',demo:'The rush order',workspace:'Employer view',billing:'Simulated checkout',review:'Review the work',pricing:'Proposed pricing'}[where]||'Work samples')+' · ProofPath'
 try{
  if(where==='workspace')return workspace(root)
  if(where==='billing')return billing(root)
  if(where==='review')return review(root)
  if(where==='demo')return demo(root)
  if(where==='sample')return sample(root)
  if(where==='pricing')return prices(root)
  if(['method','candidate','access','privacy'].includes(where))return info(root,where)
  root.className='';home(root)
 }catch(e){
  root.innerHTML=`<section class="narrow"><h1>We couldn’t open this page.</h1><p role="alert">${esc(e.message)}</p><div class="row"><button class="btn" id="retry">Try again</button>${btn('home','Overview','secondary')}</div></section>`
  root.querySelector('#retry').onclick=route
 }
}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(a?.classList.contains('skip')){e.preventDefault();main.focus()}
 else if(a?.hash&&a.hash===location.hash&&!a.target){e.preventDefault();route()}
 if(e.target.closest('[data-print]'))window.print()
 if(e.target.closest('[data-export]'))saveReport(e.target.closest('article'))
})
window.addEventListener('hashchange',route)
window.addEventListener('pageshow',e=>{if(e.persisted)route()})
route()

// Export an already authorized view. Only the visible simulation is exported.
async function saveReport(article){
 if(!article)return
 const clean=article.cloneNode(true)
 clean.querySelectorAll('.noprint,details,button,form,script,a,iframe,style,link,svg').forEach(el=>el.remove())
 let font=''
 try{font=(await import('./report-font.js')).default}catch{ /* Keep export usable if the font is unavailable offline. */ }
 const html=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; font-src data:; style-src 'unsafe-inline'"><title>ProofPath · Work sample</title><style>
 ${font}
 body{font:1.0625rem/1.62 "Hanken Grotesk",system-ui,sans-serif;color:#122e26;background:#f9f8f3;margin:5% auto;width:min(88%,54rem);overflow-wrap:anywhere}
 body>b{font-size:1.34rem;font-weight:690;letter-spacing:-.055em}
 article{margin-top:1.5rem;border-top:1px solid #cdd3cb;padding-top:1.5rem}
 h1,h2,h3{font-weight:540;letter-spacing:-.045em;line-height:1.09;text-wrap:balance}
 h1{font-size:clamp(2.55rem,4.9vw,4.5rem)} h2{font-size:clamp(1.52rem,2.55vw,2.28rem)} h3{font-size:1.35rem}
 p{text-wrap:pretty}.answer{white-space:pre-wrap}.focusbox,.panel,.callout{padding:1.25rem;background:#edf1e9;margin:1rem 0;border-radius:5px}
 .focusbox{background:#103e32;color:#f9f8f3}.focusbox b{color:#c0d5b3}
 section,.evidence,.focusbox{break-inside:avoid}.evidence{border-top:1px solid #cdd3cb;padding:1rem 0}
 .muted,.small{font-size:.93rem;color:#485952}.eyebrow,.over{font-weight:700;color:#14644d;text-transform:uppercase;letter-spacing:.09em;font-size:.75rem}
 hr{border:none;border-top:1px solid #cdd3cb}mark,ins{background:#fce8cb;color:#734516;padding:0 .18em;text-decoration:none;font-weight:650}ins{color:#103e32;background:#d9ead1}
 .spread{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap}
 @media(min-width:650px){.pair,.evidence{display:grid;grid-template-columns:1fr 1fr;gap:1rem}.evidence{grid-template-columns:1fr 2.5fr}}
 @media print{body{margin:0;width:auto;font-size:10pt;background:#fff}.focusbox,.focusbox b{color:inherit;background:none}h1{font-size:25pt}h2{font-size:16pt}h1,h2,h3{break-after:avoid}}

</style><body><b>ProofPath</b>${clean.outerHTML}</body></html>`
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}))
 a.download='ProofPath-'+({sample:'Sample',review:'Practice-review',billing:'Simulated-receipt'}[document.body.dataset.page]||'Document')+'.html'
 document.body.append(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}

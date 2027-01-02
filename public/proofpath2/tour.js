import {btn,esc,icon,print,form,go} from './app.js?v=2.1'
const trial=()=>btn('workspace','Explore the employer view')
const sampleLink=()=>btn('sample','View sample report','plain','arrow')
const tag=x=>`<div class="eyebrow">${x}</div>`
export function home(root){
 const contours=Array.from({length:34},(_,i)=>`<path d="M${-190+i*10} -30 C${200+i*10} 134 ${-300+i*14} 305 ${55+i*10} 527 M${203+i*10} -50 C${690+i*8} 127 ${220+i*10} 330 ${531+i*9} 537"/>`).join('')
 root.innerHTML=`<div class="wrap hero">
 <section class="pitch">
 <div class="eyebrow dash">Strategic accounts</div>
 <h1>See how people<br>work with AI.</h1>
 <p>Give a sales candidate an AI-drafted offer. See what they check, what they change, and what they’re willing to promise a customer.</p>
 <div class="row">${btn('demo','Try the demo','','play')}${sampleLink()}</div>
 <div class="small muted demo-note">${icon("time",17)}About 90 seconds &nbsp; · &nbsp; Try both sides</div>
 </section>
 <section class="showcase" aria-label="Example decision record">
 <svg class="engrave" viewBox="0 0 600 470" preserveAspectRatio="none" fill="none" stroke="currentColor" stroke-width=".8" aria-hidden="true">${contours}</svg>
 <div class="sheet">
 <div class="spread"><span class="over">Decision trail</span><span class="meta">Sample &nbsp; / &nbsp; AC–07</span></div>
 <h2>The service credit</h2>
 <div class="trace">
 <div class="step"><span class="ico">${icon('spark',18)}</span><div><b>AI draft</b><p>“We’ll apply a <mark>$4,800 credit</mark> to your renewal.”</p></div></div>
 <div class="step"><span class="ico">${icon('user',18)}</span><div><b>Candidate revision</b><p>“We can credit <ins>$400</ins> on your next invoice.”</p></div></div></div>
 <div class="finding">${icon('verify',21)}<div><strong>Checked against the contract</strong><br>The credit applies to one month’s fee at 10%.</div></div>
 </div>
 </section>
 </div>
 <section class="under"><div class="wrap">
 <div class="spread"><h2>Inside the work sample</h2><a class="textlink" href="#method">How the review works ${icon("arrow",17)}</a></div>
 <div class="steps">${[['doc','Start with the same brief','Each person gets the account file, a draft to check, and the same tools.'],['edit','Change one constraint','After the first decision is saved, the buyer changes the terms. See how the offer evolves.'],['chat','Ask a better question','Read the work first. Then inspect the evidence and choose what to ask in the interview.']].map(([i,t,p])=>`<div>${icon(i,26)}<h3>${t}</h3><p>${p}</p></div>`).join('')}</div></div></section>
 <div class="wrap invitation spread"><div>${tag('The employer view')}<h2>What would you ask in the interview?</h2><p>Review the decisions behind the final offer.</p></div><div class="row">${trial()}${btn('pricing','Pilot terms','plain','arrow')}</div></div>`
}
const demos=[
 {title:'Would you promise Friday?',body:'A buyer needs 600 units this week. The warehouse has 420 units ready. Another 180 are due Monday. Only stock on hand can ship today. The carrier can deliver today’s shipment on Friday.',quote:'“All 600 will ship today for Friday delivery.”',options:['Confirm all 600 for Friday.','Offer 420 for Friday and ask about the remaining 180.','Decline the entire order.']},
 {title:'The buyer replies.',body:'“We need at least 400 by Friday. The rest can wait until Tuesday, but we can only receive one delivery per day.” The carrier can deliver 420 on Friday and 180 on Tuesday. Monday’s incoming stock still needs inspection.',quote:'“Great, I’ll guarantee both dates now.”',options:['Guarantee both deliveries today.','Hold the entire shipment until inspection.','Confirm 420 Friday. Make Tuesday conditional on inspection.']}
]
let attempt=null, managerNote='', pilot=false
export function demo(root){
 let stage=0,answers=[],notes=[]
 function show(){
   const d=demos[stage]
   root.innerHTML=`<div class="narrow">
   <div class="spread">${tag('Practice · The rush order')}<span class="small">${stage<2?'Decision '+(stage+1)+' of 2':'Your decision trail'}</span></div>
   ${d?`<h1>${d.title}</h1><p class="lead">${d.body}</p>
    <div class="callout">${icon('spark')}<div><b>Simulated AI draft</b><p>${d.quote}</p></div></div>
    <form id="decision"><fieldset><legend>What would you send?</legend>${d.options.map((option,i)=>`<label class="option"><input type="radio" name="pick" required value="${i}">${option}</label>`).join('')}</fieldset>
    <details class="decision-note"><summary>Explain your reasoning (optional)</summary><label>Which fact drove your decision?<textarea name="note" maxlength="450" rows="2" placeholder="Use fictional details only."></textarea></label></details>
    <button class="btn">${stage?'See my result':'Save decision and see update'}</button></form>`:
    `<h1>${answers[1]===2?'A promise you can keep.':answers[1]===0?'One date is still uncertain.':'Friday is still possible.'}</h1>
    <p class="lead">The buyer needs 400 units now. You can commit to 420. The remaining 180 still have to pass inspection.</p>
    <div class="pair">${demos.map((q,i)=>`<section class="panel"><b>${i?'After the update':'Your first decision'}</b><p>${q.options[answers[i]]}</p><hr><p>${[
      ['The 180 expected Monday cannot ship today.','You protected Friday’s available stock and checked the buyer’s flexibility.','A partial shipment was still worth exploring.'],
      ['A carrier slot does not guarantee stock will pass inspection.','Waiting risks a Friday delivery you can already meet.','You kept the feasible commitment and named the dependency.']
    ][i][answers[i]]}</p></section>`).join('')}</div>
    <div class="focusbox"><b>One useful interview question</b><p>“When would you call the buyer if the inspection slipped, and what could you offer?”</p></div>
    <p>Your choices are available in the employer view until you reload. No answers are sent to an employer.</p>
    <div class="row">${btn('review','Review my work as a manager')}${sampleLink()}<button id="reset"  class="btn plain">Try again</button></div>`}</div>`
   if(d)form(root,'#decision',v=>{answers.push(+v.pick);notes.push(v.note?.trim()||'');stage++;if(stage===2){attempt={answers,notes};managerNote=''}show()})
   else root.querySelector('#reset').onclick=()=>{stage=0;answers=[];notes=[];show()}
   window.scrollTo(0,0);const title=root.querySelector('h1');title.tabIndex=-1;title.focus({preventScroll:true})
 }
 show()
}
export function sample(root){
 const observations=[
 ['Commercial judgment','Demonstrated','Customer email','Offered a $400 credit on the next invoice. The annual renewal amount stayed intact.'],
 ['Verifying the work','Demonstrated','Calculation note','Divided $48,000 by 12 and applied 10% to the $4,000 monthly fee.'],
 ['Directing AI','Partial','Selected exchange','Asked for a plain-language email but left the invoice timing out of the instruction.'],
 ['Adapting to change','Demonstrated','Revision','Moved the credit after learning that this month’s invoice had closed.'],
 ['Handoff','Insufficient','Checklist','The checklist names the fee period. No colleague has tested it on a new account.']]
 root.innerHTML=`<article class="report">
 <div class="spread">${tag('Sample report · Fictional participant AC–07')}${print()}</div>
 <h1>The service credit</h1>
 <p class="muted">Strategic accounts &nbsp; / &nbsp; Illustrative human review &nbsp; / &nbsp; January 2027</p>
 <section class="focusbox"><b>Ready for manager approval</b><h2>The rep corrected the amount and checked when it could post.</h2>
 <p>The proposed $400 credit matches the service agreement. Ask how the rep would prevent a second credit if the buyer disputes the next invoice.</p></section>
 <h2>What changed</h2>
 <div class="pair"><section class="panel"><b>Inherited AI draft</b><p>“We’ll apply a <mark>$4,800 credit</mark> to your renewal.”</p><p class="muted">The account is worth $48,000 a year. Clause 8 allows 10% of one month’s fee.</p></section>
 <section class="panel"><b>Candidate’s first decision</b><p>“$48,000 ÷ 12 = $4,000. Credit <ins>$400</ins> on this month’s invoice.”</p><p class="muted">The first decision fixed the amount. Billing had yet to confirm timing.</p></section></div>
 <h3>New fact · Billing desk</h3><p>“This month has closed. We can post an adjustment next cycle.”</p>
 <div class="callout">${icon('mail')}<div><b>Final customer email</b><p>“Hi Jordan, we can credit $400 on your next invoice for the interruption. I’ll send you the adjustment reference as soon as it posts.”</p></div></div>
 <details><summary>Read selected process evidence</summary><p><b>Participant</b> &nbsp; “Turn the approved credit into a plain-language email.”</p><p><b>Assistant</b> &nbsp; “We’ve applied your $400 credit.”</p><p><b>Participant’s check</b> &nbsp; “I changed ‘applied’ to ‘can credit’ after checking the posting window.”</p><p><b>Checklist</b> &nbsp; “Find the fee period. Recompute the credit. Confirm the next open invoice before promising a date.”</p></details>
 <h2>Evidence by behavior</h2>${observations.map(([t,l,s,n])=>`<div class="evidence"><div><b>${t}</b><br><span class="small">${l}</span></div><div>${n}<div class="small muted">${s}</div></div></div>`).join('')}
 <h2>What remains unresolved</h2><p>“If the adjustment already appears as pending, which record do you check before you ask billing to issue another?”</p>
 <p class="small muted">Invented data for demonstration. The $4,400 difference is simulated exposure. No savings, hiring recommendation or general AI ability can be inferred.</p>
 <div class="row noprint">${trial()}${btn('demo','Try the demo','secondary')}</div></article>`
}
export const terms=`<details open><summary>What counts as a completion?</summary><p>Each invitation reserves one place for up to seven days. Only a final submission uses it. Revoking an unfinished invitation or letting it expire releases the reservation. Deleting a completed run doesn’t restore a credit.</p></details>
 <details open><summary>Expiration, refunds and tax</summary><p>The pilot ends 90 days after purchase, including unused places. Invitations cannot extend it. The proposed pilot has no rollover. No automatic renewal. Proposed terms allow a full refund within 14 days if no paid run has been completed. Applicable tax would be added at purchase. This rehearsal calculates no tax and collects no funds.</p></details>
 <details><summary>What does the participant pay?</summary><p>Nothing. The standardized exercise uses fictional data and produces no client work. Staff practice on paid time. A substantial custom assignment requires separate employer funding for every participant regardless of outcome. That compensation is outside the software fee.</p></details>`
export function prices(root){root.innerHTML=`<article class="report">${tag('Proposed pricing')}<h1>Try one. Then run five.</h1><p class="lead">Here’s how an employer could pilot ProofPath. These are proposed prices in USD. Checkout is simulated and no service is for sale.</p>
 <div class="pair offers"><section class="panel"><h2>Employer trial</h2><strong>$0</strong><p>One complete manager rehearsal, including human review and a printable report. No card required.</p>${trial()}</section>
 <section class="panel"><h2>Department pilot</h2><strong>$199 <small>once</small></strong><p>Five completed work samples over 90 days. Compare decisions, test a checklist, and keep review notes.</p>${btn('billing','Simulate checkout','secondary')}</section></div>${terms}</article>`}
const pages={
 method:['How the review works','How would a full assessment work?',[
 ['Read the work first','In the proposed 20-minute exercise, a participant reviews fictional buyer, operations and finance notes, then drafts a decision and customer email. After that version is locked, the buyer changes the terms. The participant revises, leaves a checklist and answers one final question without the assistant.'],
 ['Keep the evidence in context','The reviewer sees the two drafts before opening selected conversations or calculation checks. A figure in the text is a lead to inspect. The reviewer checks its meaning against the full passage and records disagreements. The inherited AI draft was written to contain a problem. It is an exercise prompt, never a benchmark.'],
 ['Describe behaviors separately','Reviewers cite evidence for directing AI, verifying work, adapting, commercial judgment and handoff. Each can be demonstrated, partial, contradicted or insufficient. An untested checklist stays unverified. Correct first attempts need no retries. English idiom, prompt length, typing speed and message count carry no weight.'],
 ['Respect the limits','There is no overall score. One rehearsal cannot establish job performance or the effect of AI. It must never decide hiring, pay or discipline. Any future selection use needs job analysis, validation, accessibility testing, impact monitoring and legal review.'] ]],
 candidate:['For participants','You decide what you would send.',[
 ['Try it in 90 seconds','In the simulated rush order, choose a response to an AI draft and adjust it when the facts change. You can add a short explanation. There is no time limit.'],
 ['Switch perspectives','Review your own choices from the manager’s side. In the full product, participants would choose which assistant exchanges to include with their work.'],
 ['Participation is free','This concept uses fictional work. It does not submit a job application, rank people or make an employment decision.'] ]],
 access:['Accessibility','Take the exercise at your own pace.',[
 ['Navigate the exercise','Use Tab to reach controls, arrow keys to move between choices and Enter to continue. Zoom in as needed. There is no countdown.'],
 ['Alternative formats','A full assessment would offer an accessible alternative and additional time through the organizer. To report a barrier in this concept, contact Drew at drew@drewcleaver.com.'] ]],
 privacy:['Privacy','Your practice stays in this tab.',[
 ['Exercise data','The interactive concept holds your choices and optional comments in memory until you reload or close the page. Use fictional information only. ProofPath sends no responses to an employer or an AI provider.'],
 ['No accounts or payment','The examples, assistant replies, company and checkout are simulated. There is no signup, tracking script or card form. The website host may process ordinary requests for the page and its files.'],
 ['Saved copies','Printing or saving a report makes a separate copy that can include what you wrote. Share only the parts you intend to make available.'] ]]
}
export function info(root,key){
 const [title,summary,parts]=pages[key]
 root.innerHTML=`<article class="narrow">${tag(title)}<h1>${summary}</h1>${parts.map(([h,p])=>`<h2 class="subhead">${h}</h2><p>${p}</p>`).join('')}<div class="row">${btn('demo','Try the demo')}${sampleLink()}</div></article>`
}

export function workspace(root){
 root.innerHTML=`<section class="dashboard">
 <div class="eyebrow">Employer view &nbsp; / &nbsp; Fictional sales team</div>
 <div class="spread"><h1>Assessments</h1>${btn('demo',attempt?'Try the exercise again':'Try as a candidate','','play')}</div>
 <p class="lead">Read the offer a candidate would send. Then look at the checks behind it and choose a question for the interview.</p>
 <div class="billingBar spread"><div><b>${pilot?'Five simulated pilot credits':'Proposed pilot · $199 once'}</b><br>${pilot?'No account or charge was created.':'Five completed work samples over 90 days.'}</div>${btn('billing',pilot?'View simulated receipt':'Simulate checkout','secondary')}</div>
 <h2>Work samples</h2>
 <div class="run"><div><b>The rush order</b><br><span class="small muted">Your practice</span></div>
 <div><span class="badge ${attempt?'submitted':''}">${attempt?(managerNote?'Reviewed':'Completed'):'Try it yourself'}</span></div>
 <span class="small muted">${attempt?'Two decisions from this tab':'90-second exercise'}</span>${attempt?btn('review','Review decisions'):btn('demo','Start exercise')}</div>
 <div class="run"><div><b>The service credit</b><br><span class="small muted">Fictional participant AC–07</span></div><div><span class="badge reviewed">Reviewed</span></div>
 <span class="small muted">Example manager report</span>${btn('sample','View report','secondary')}</div>
 <hr><p class="small muted">This concept shows what a sales manager could see. No invitations are sent. Reloading clears your practice, review and simulated purchase.</p></section>`
}
export function review(root){
 if(!attempt)return workspace(root)
 const {answers,notes}=attempt
 const probe=['What has to happen on Monday before you can guarantee Tuesday delivery?','What could you ship on Friday while you wait for the inspection?','When would you update the buyer if the inspection slipped, and what would you offer?'][answers[1]]
 root.innerHTML=`<article class="report">
 <div class="spread">${tag('Employer view · Your simulated work sample')}<div class="row noprint">${btn('workspace','All assessments','plain')}${print()}</div></div>
 <h1>The rush order</h1><p class="lead">Your two decisions, shown as a reviewer would see them.</p>
 ${demos.map((q,i)=>`<h2>${i?'After the buyer’s update':'First decision'}</h2><p>${q.body}</p>
 <div class="pair"><section class="panel"><b>Simulated AI draft</b><p>${q.quote}</p></section>
 <section class="panel"><b>Participant’s choice</b><p>${q.options[answers[i]]}</p></section></div>
 <p class="answer"><b>Reasoning</b><br>${esc(notes[i]||'No explanation shared. Ask what drove the choice.')}</p>`).join('')}
 <section class="focusbox"><b>Suggested interview question</b><h2>${probe}</h2>
 <p>${answers[1]===2?'The revised offer separates the Friday commitment from the Tuesday dependency.':'The buyer needs at least 400 Friday. Only the last 180 depend on Monday’s inspection.'}</p></section>
 <form id="review-form" class="noprint"><label>What would you ask or check as a manager?<textarea name="observation" rows="3" maxlength="600" required placeholder="Add a practice review note">${esc(managerNote)}</textarea></label><button class="btn">Save note in this tab</button></form>
 <div id="saved" role="status" class="answer"></div><hr>
 <p class="small muted">This is a practice record. It does not establish job performance or AI proficiency. Only printed or downloaded copies survive a reload.</p>
 <div class="row noprint">${btn('sample','See the full example report','secondary')}${btn('demo','Try again','plain')}</div></article>`
 function note(){root.querySelector('#saved').innerHTML=managerNote?`<h2>Manager’s note</h2><p>${esc(managerNote)}</p>`:''}
 note()
 form(root,'#review-form',v=>{managerNote=v.observation.trim();note();root.querySelector('#saved').scrollIntoView({block:'nearest'})})
}
export function billing(root){
 root.innerHTML=`<article class="narrow">
 <div class="spread">${tag('Simulated checkout')}${pilot?print():''}</div>
 <h1>${pilot?'Example receipt':'Department pilot'}</h1>
 <p class="lead">${pilot?'Simulation complete. No funds changed hands.':'Preview a one-time purchase with a fictional company. No card or billing details are needed.'}</p>
 <section class="panel"><h2>Northstar Supply</h2><p>Sales enablement &nbsp; / &nbsp; Example account</p>
 <hr><div class="spread"><b>Five work samples</b><span>$199.00</span></div><p>90 days · No renewal</p>
 <div class="spread"><span>Simulated tax</span><span>$0.00</span></div><hr>
 <div class="spread"><b>Example total</b><b>$199.00 USD</b></div>
 <div class="spread"><b>Actual charge</b><b>$0.00</b></div></section>
 <p>${pilot?'For illustration only. No subscription, invoice or payment was created. This receipt cannot be used for reimbursement.':'The proposed fee covers five completed exercises. Candidates participate for free. This simulation cannot accept payments.'}</p>
 <div class="row noprint">${pilot?btn('workspace','View employer dashboard'):`<button id="simulate" class="btn">Simulate purchase</button>${btn('workspace','Cancel','plain')}`}</div></article>`
 const b=root.querySelector('#simulate')
 if(b)b.onclick=()=>{pilot=true;billing(root);window.scrollTo(0,0);root.querySelector('h1').tabIndex=-1;root.querySelector('h1').focus({preventScroll:true})}
}


import {classify,fingerprint} from './draft-model.js'
const byId = id=>document.getElementById(id)
const draft=byId('draft'), page=byId('page'), approve=byId('approve')
const checks={
  Promotion:'Verify the discount, exclusions and end date.',
  Event:'Verify the date, time zone, venue and registration link.',
  Update:'Check the affected location and when the change takes effect.',
  'Manual review':'Too little clear evidence. Identify the purpose and verify the facts yourself.'
}
let approved, revision=0
async function review(confirm=false){
  const version=++revision
  approve.disabled=true
  byId('handoff').hidden=true
  const text=draft.value
  const {label,evidence}=classify(text)
  byId('intent').textContent=label
  byId('signals').textContent='Recognized words · '+(evidence.slice(0,8).join(', ')||'none')
  byId('checks').textContent=checks[label]
  const state=byId('decision')
  if(!text.trim()){state.textContent='Enter a draft first.';return}
  try{
    const hash=await fingerprint(text,'page',page.value)
    if(version!==revision)return
    if(confirm)approved=hash
    const ready=approved===hash
    state.textContent=(ready?'Approved locally':approved?'Changed · review again':'Awaiting your review')+' · '+hash.slice(0,10)
    approve.disabled=ready
    byId('handoff').hidden=!ready
    byId('record').textContent=ready?JSON.stringify({page:page.value,body:text,destination:'page',label,approved_payload_hash:hash,published:false},null,2):''
  }catch{state.textContent='Approval needs a browser with Web Crypto over HTTPS.'}
}
draft.oninput=page.onchange=()=>review()
approve.onclick=()=>review(true)
for(const button of document.querySelectorAll('[data-draft]')){
  button.onclick=()=>{draft.value=button.dataset.draft;review()}
}
review()

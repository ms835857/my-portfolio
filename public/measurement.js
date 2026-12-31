// Default to no Google requests. Use a portfolio-specific preference on this shared origin.
(() => {
  const id = 'G-8NWTNPJ55M'
  const key = 'dev-handyman.analytics.v1'
  let choice = ''
  try { choice = localStorage.getItem(key) || '' } catch { /* Storage may be blocked. Keep consent in memory only. */ }
  const bar = document.createElement('div')
  bar.className = 'dh-choice'
  bar.innerHTML = `<button class="dh-settings" type="button">Privacy</button>
  <section aria-label="Analytics preference" class="dh-panel">
  <strong>Optional analytics</strong>
  <p>Allow Google Analytics cookies to measure page visits and contact clicks? Google receives device and usage data. You can change this anytime under Privacy. <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google privacy policy</a></p>
  <button type="button" data-answer="no">Decline</button>
  <button type="button" data-answer="yes">Allow</button></section>`
  const panel = bar.querySelector('section')
  const toggle = bar.querySelector('.dh-settings')
  const display = visible => {
    panel.hidden = !visible
    toggle.hidden = visible
  }
  function enable() {
    window.dataLayer = window.dataLayer || []
    function tag(){window.dataLayer.push(arguments)}
    tag('js',new Date())
    tag('config',id,{
      cookie_domain:'none',cookie_path:'/my-portfolio/',cookie_prefix:'dh',
      allow_google_signals:false,allow_ad_personalization_signals:false,
      page_location: location.origin+location.pathname, page_referrer: document.referrer ? new URL(document.referrer).origin : ''
    })
    const script=document.createElement('script')
    script.async=true
    script.src='https://www.googletagmanager.com/gtag/js?id='+id
    document.head.append(script)
    document.addEventListener('click',e=>{
      const href=e.target.closest('a')?.getAttribute('href') || ''
      if (/^(mailto:|https:\/\/(wa.me|www.instagram.com)\/)/.test(href))
        tag('event','contact_click',{channel:href.startsWith('mailto:')?'email':href.includes('wa.me')?'whatsapp':'instagram'})
    })
  }
  document.addEventListener('focusin', e => { if (e.target.closest?.('.brief')) display(false) })
  toggle.onclick=()=>{display(true);panel.querySelector('button').focus()}
  panel.onclick=e=>{
    const next=e.target.dataset.answer
    if(!next)return
    try {localStorage.setItem(key,next)} catch { /* Storage may be blocked. Keep consent in memory only. */ }
    display(false)
    if(next==='yes' && choice!=='yes')enable()
    if(next==='no' && choice==='yes'){
      window['ga-disable-'+id]=true
      for(const cookie of document.cookie.split(';')){
        const name=cookie.split('=')[0].trim()
        if(name.startsWith('dh_ga'))document.cookie=name+'=; Max-Age=0; Path=/my-portfolio/'
      }
      location.reload()
    }
    choice=next
    toggle.focus()
  }
  display(!['yes','no'].includes(choice))
  document.body.append(bar)
  if(choice==='yes')enable()
})()

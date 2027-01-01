const offers = {
  'reverse-engineering': ['Software analysis','Reverse engineering','& app rebuilds','What needs to work again?', [
    ['Recover a missing rule','I compare inputs and outputs to explain how an older app calculates a result or formats a file.'],
    ['Recreate a feature','I rebuild a screen or workflow in original code, then compare the result with your existing application.'],
    ['Find a simpler route','If an integration breaks, I check whether a supported export or a small adapter can keep your current tools working.']
  ], 'What feature needs to match? What examples can you share safely?', 'A map of the behaviour, repeatable checks and any agreed source code. I mark open questions so your next developer knows what still needs testing.'],
  'web-development': ['Web development','Business websites','& portfolios', 'What should visitors be able to do?', [
    ['Request a quote','A service page with examples, an enquiry form and an email confirmation. We’ll submit a test lead together and check your inbox.'],
    ['Explore your work','A gallery with project details and filters. A visitor can open a project on a phone and ask about similar work.'],
    ['Finish an existing site','Send a page that breaks on mobile or loses enquiries. I’ll reproduce the issue, fix it and share the steps to verify it.']
  ], 'Which pages do you need? Do you already have a domain, copy and images?', 'A page list, a mobile layout and a launch checklist covering links, forms, page titles and search previews.'],
  'workflow-automation': ['Workflow automation','Workflow automation','& API integration', 'Which task keeps coming back?', [
    ['Capture leads','Move enquiries from your website to a spreadsheet or CRM. We’ll submit one lead twice and check that your team sees a single record.'],
    ['Prepare reports','Combine exports and email a weekly summary. Check the totals against a sample file and see how missing rows are flagged.'],
    ['Route approvals','Send a draft to the right reviewer. Try a rejection, edit the draft and check that the next step waits for approval.']
  ], 'Which apps are involved? How often does this run, and what should happen if it fails?', 'A map of the steps, a test run with sample records and instructions for pausing the workflow or retrying a failed step.'],
  'mobile-app-development': ['Mobile app development','Mobile apps for','everyday work', 'What do you need to test first?', [
    ['A new idea','Try a clickable flow on a phone. Watch a customer find a service, pick a time and review a booking before you fund the full build.'],
    ['A working feature','Connect a screen to your API. Check that saved changes survive a restart and a lost connection gives users a way to retry.'],
    ['An existing app','Share the device model and steps behind a crash or a stuck screen. I’ll check the fix on the agreed devices and document it.']
  ], 'Android, iOS or both? Who uses the app, and what should they be able to finish?', 'A prototype or test build for the agreed devices, a list of tested scenarios and a handover note covering any remaining store release steps.'],
  'facebook-bot': ['Case study · In development','Facebook','Page Bot', 'How a team can review posts', [
    ['Choose a Page','Start in the right workspace. Each brand has its own drafts and calendar so a reviewer can focus on one client at a time.'],
    ['Review the copy','Read the draft in context and approve it. A team can agree on the wording before choosing a publishing time.'],
    ['Check the schedule','Check the destination and time separately. The sample below stops at a dry run so you can test the process safely.']
  ], 'Who prepares your content? Who approves it, and how do you track planned posts?', 'For a custom workflow, we can start with a sample calendar, reviewer roles and a dry run using fictional posts.']
}
const icons = {
 web:'M3 5H21V19H3Z M3 10H21 M7 7.5h1 M10 7.5h1',
 flow:'M3 3h6v6H3Z M15 15h6v6h-6Z M9 6h6q3 0 3 3v6 M6 9v6q0 3 3 3h3',
 phone:'M6 2h12v20H6Z M10 18h4',
 check:'M4 12l5 5L20 6',
 mail:'M2 5h20v14H2Z M2 5l10 8 10-8',
 code:'M7 6l-6 6 6 6 M17 6l6 6-6 6 M14 3l-4 18'
}
const icon = key => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[key]}"/></svg>`
function art(slug) {
 const web=slug==='web-development', phone=slug==='mobile-app-development', rebuild=slug==='reverse-engineering', flow=rebuild || slug==='workflow-automation'
 const screen=web ? `<div class="browser"><i></i><i></i><i></i></div>
 <svg viewBox="0 0 360 176" class="land"><defs><linearGradient id="ridge" x2="0" y2="1"><stop stop-color="#ffdc85"/><stop offset="1" stop-color="#b45719"/></linearGradient></defs>
 <circle cx="247" cy="92" r="63" fill="url(#ridge)"/><path fill="#b47737" d="M0 149L88 80 131 113 200 66 265 122 324 74 360 120V176H0Z"/>
 <path fill="#77441e" d="M0 145L135 71 200 133 269 95 360 144V176H0Z"/>
 <path fill="#30241e" d="M0 95L86 121 129 103 214 153 312 110 360 129V176H0Z"/>
 <path fill="#171619" d="M0 126L122 154 181 143 217 163 360 114V176H0Z"/></svg><b>Explore.</b><div class="lines"></div>` :
 flow ? `<svg viewBox="0 0 360 240" class="pipes"><path d="M54 120H148 M190 120H220Q246 120 246 95V79Q246 55 270 55H310 M220 120Q246 120 246 145V161Q246 185 270 185H310"/></svg>
 ${(rebuild?['code','flow','web','check']:['mail','flow','web','check']).map((k,i)=>`<span class="node n${i}">${icon(k)}</span>`).join('')}` :
 phone ? `<div class="notch"></div><small>My orders</small><strong>#0248</strong><div class="track">✓　 Received<br>✓　 Packed<br>●　 In transit</div><div class="lines"></div>` :
 `<strong>Post calendar</strong><div class="days">${Array.from({length:21},(_,i)=>`<span>${i+1}</span>`).join('')}</div>`
 return `<div class="scene" aria-hidden="true"><div class="model">
 <div class="panel ${web?'site':phone?'phone':flow?'flow':'calendar'}">${screen}</div>
 <div class="chip">${icon(web?'code':phone?'phone':flow?'flow':'check')}${web?'Responsive':phone?'Order updated':rebuild?'Output matched':flow?'Lead saved':'Draft approved'}</div>
 </div></div>`
}
export function layout(slug,tags,desc,body,brief,menu){
 const [category,title,accent,question,cards,prompt,handover]=offers[slug]
 const bot=slug==='facebook-bot'
 const email='mailto:ms835857@gmail.com?subject='+encodeURIComponent(category+' enquiry')+'&body='+encodeURIComponent('Hi Saad,\n\nMy project goal is …\n\n'+prompt+'\n\nMy preferred timeline is …')
 return `<!doctype html><html lang="en"><head>
 <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 ${tags}
 <link rel="preload" as="font" type="font/woff2" href="./fonts/poppins-latin-600-normal.woff2" crossorigin>
    <link rel="stylesheet" href="./fonts/poppins.css">
 <link rel="stylesheet" href="./services.css">
 <script defer src="./services.js"></script></head><body>
 <canvas aria-hidden="true"></canvas>
 <header><a class="brand" href="./"><img src="./assets/images/my-avatar.png" width="200" height="196" alt=""><span>Dev_Handyman<small>Muhammad Saad</small></span></a>
 <nav><a href="./">Portfolio</a><a href="#scope">Scope</a><a href="#contact">Contact</a></nav>
 <button id="motion" hidden aria-label="Pause animation">Ⅱ</button></header>
 <main><div class="hero"><div><div class="tag">${category}</div>
 <h1>${title} <br><em>${accent}</em></h1><p>${desc}</p>
 <div class="actions"><a class="primary" href="${bot?'#example':'#contact'}">${bot?'Try the demo':'Request a quote'} ↗</a><a href="${bot?'#contact':'#work'}">${bot?'Discuss a project':'See an example'} ↓</a></div></div>
 ${art(slug)}</div>
 <section id="scope"><h2>${question}</h2>
 ${bot?'':`<p><a href="#${slug==='workflow-automation'?'lead-checklist':'project-checklist'}">Try the ${slug==='workflow-automation'?'lead routing':slug==='web-development'?'contact form repair':'app prototype'} checklist ↓</a></p>`}<div class="grid">${cards.map(([label,text],i)=>`<article><small>0${i+1}</small><h3>${label}</h3><p>${text}</p></article>`).join('')}</div></section>
 ${body}
 <section class="brief" id="contact"><div class="tag">Remote projects worldwide</div><h2>Request a project estimate</h2><p>${brief}</p>
 <p><b>What affects the estimate?</b> ${prompt}</p><p><b>Suggested handover</b> · ${handover}</p>
 <div class="actions"><a class="primary" href="./#contact">Send a project brief ↗</a><a href="${email}">Email Muhammad Saad ↗</a><a href="https://www.instagram.com/dev_handyman/">Instagram ↗</a><a href="https://x.com/ms18833" rel="me">Saad on X ↗</a></div>
 <p>ms835857@gmail.com</p></section></main>
 <footer><a href="./">Portfolio</a>${menu}</footer></body></html>`
}

import {research} from "./research.mjs"
import {articles, renderArticle} from './articles.mjs'
import {clientGuide} from './client-guides.mjs'
import {layout} from './service-layout.mjs'
import {writeFileSync, readFileSync, readdirSync} from 'node:fs'
const base='https://ms835857.github.io/my-portfolio/'
const links=['https://www.instagram.com/dev_handyman/','https://www.facebook.com/profile.php?id=61597915295888','https://www.linkedin.com/in/muhammad-saad-webdev/','https://github.com/ms835857','https://x.com/ms18833']
const owner={'@type':'Person','@id':base+'#saad',name:'Muhammad Saad',alternateName:'Dev_Handyman',knowsAbout:['Software reverse engineering','Application reconstruction','Workflow automation','Mobile app development','Web development'],jobTitle:'Freelance web and mobile app developer',url:base,brand:{'@type':'Brand',name:'Dev_Handyman',sameAs:links.slice(0,2)},sameAs:links.slice(2)}
const pages=[
  ['reverse-engineering','Software reverse engineering and application rebuilding','Software Reverse Engineering & Legacy App Rebuilds',
   'I trace undocumented software, analyse Windows installers and rebuild app features in fresh code. Start with one workflow and a test you can repeat.',
   'A report the old app still gets right','Imagine replacing a desktop app whose monthly totals differ from the new system by a few cents. I would compare the two outputs on small test orders, varying one line at a time to find out where each system rounds. Then I would rebuild that calculation and give you test cases for both totals and refunds.',
   'Windows installer analysis','In a static review, the installer filename, Windows version details and embedded MSI named different products. I traced the package layers and documented 265 archive entries without running the executable. That established what was packaged. It could not establish how the program behaves when run.',
   'See how I test another workflow','./flutter-checkout.html','Describe one feature you need to keep, the software you are authorised to share and what a correct result looks like. Start with a redacted example. Please leave out executables, passwords and customer data.'],
  ['web-development','Small business websites and portfolios','Small Business Website Design & Contact Form Repair',
   'I build responsive websites and portfolios for small businesses. Hire me for a new React site, a mobile layout fix or a contact form repair.',
   'A useful first release','A visitor should be able to see your work, understand the service and contact you from a phone. I start with one page and one action. For a portfolio, that might be a project gallery with a quote request that tells you which project caught their eye.',
   'Z-Tour · university project','I built an interactive travel explorer with React, Three.js and D3.js. Visitors can compare destinations by budget, duration and group size. A business catalogue can use the same filtering approach to make a large selection easier to browse.',
   'Try the 3D travel explorer','https://ms835857.github.io/z-tour/','Send your current URL or a design, the pages you need and the action you want visitors to take.'],
  ['workflow-automation','Workflow automation and API integration','CRM Workflow Automation & API Integration',
   'I connect website forms to your CRM using Python and APIs. I test duplicate leads, missed alerts and failed transfers before handover.',
   'One enquiry, one record','A contact form can check required fields, look for duplicates and send the right person an alert. I test what happens if a service is offline or the same request arrives twice. Your team should be able to identify and retry a failed step.',
   'Building a simpler Facebook content manager','I built an interface around the Meta API to simplify routine content management. Setting up the integration was the hardest part. For a new workflow, I first check whether the tools allow the exact action you need before committing to the build.',
   'Explore the Facebook Page bot','./facebook-bot.html','Tell me which two tools you use, what starts the task and where the result should go. A fictional example is enough. Please keep passwords and customer data private.'],
  ['mobile-app-development','Mobile app development for businesses','Mobile App Prototypes & Flutter Bug Fixes',
   'Hire me to build a mobile app prototype or fix a Flutter bug. I test bookings, sign-in and order tracking on agreed devices and document the result.',
   'A first version you can test','For an order tracker, I start with one complete journey. Sign in, place a test order and check its status from another session. Then I test a second account to make sure the first customer’s order stays private.',
   'KisanSaathi · university project','I contributed to a bilingual farming app in English and Urdu. The Flutter prototype combines farm records, expenses and a Firebase store. I checked that two accounts saw separate order histories. The checkout is a prototype and does not process payments.',
   'Browse my project portfolio','./','Describe the main task, who uses it, the devices you need to support and whether you have an existing backend.']
]
const related = {
  'reverse-engineering': 'If the old app exports a useful file, a small <a href="./workflow-automation.html">integration</a> may save you the cost of a full rebuild.',
  'web-development': 'Already have a form? I can <a href="./workflow-automation.html">connect website enquiries to your CRM</a> so you can assign a lead without copying the message by hand.',
  'workflow-automation': 'If customers leave the form before submitting, start with the form itself. I can <a href="./web-development.html">repair your website’s contact form</a> and then test the complete enquiry route.',
  'mobile-app-development': 'For occasional bookings, a <a href="./web-development.html">mobile-friendly website</a> may be enough. An app makes more sense when returning users need frequent updates or offline access.'
}
const questions = {
  'reverse-engineering': [
    ['Can you recreate an application without its original source?', 'Sometimes. I start with one screen, input and result. We agree on what must match, then I write a new implementation and compare both versions. Hidden rules and external services may limit what can be verified.'],
    ['What can we finish in a weekend?', 'A small investigation can cover one reproducible discrepancy, a behaviour map and a recommendation. Once the cause is clear, we can price a fix or a rebuild separately. Pricing is negotiable.'],
    ['What can I share?', 'Only software and materials you own or have permission to analyse. I work on compatibility, repair and rebuilding. I do not remove licensing or access controls.']
  ],
  'web-development': [
    ['Can you fix my current site?', 'Yes. Send the page address, the device you used and what went wrong. For a broken contact form, I check the form, the server response and whether a test message reaches your inbox.'],
    ['What do I need for a portfolio website?', 'Start with your strongest projects, permission to show any client work and a clear way for visitors to contact you. For each project, explain the problem, your role and what changed.']
  ],
  'workflow-automation': [
    ['Can I keep my existing tools?', 'I first check what your tools can send and receive through an API, webhook or file export. If a step needs someone to approve it, we can keep that decision in your hands.'],
    ['How do we test without touching customer data?', 'We can use made-up records and a dry run. For a lead form, I would try a valid enquiry, a duplicate and a missing email address, then show you where each one ends up.']
  ],
  'mobile-app-development': [
    ['Can we start with a prototype?', 'Yes. Pick one task a customer must finish, such as submitting an order. I can build that journey with sample data so you can test it on a phone before investing in a full app.'],
    ['What if my app already has a backend?', 'Share the API documentation and an example response with personal details removed. I’ll check sign-in, permissions and what the app should show if a request fails.']
  ]
}
const menu=current=>pages.filter(([slug])=>slug!==current)
  .map(([slug,title])=>`<a href="./${slug}.html">${title}</a>`).join(' ')
function meta(path,title,description,data) {
 const url=base+path
 const htmlTitle=title.replaceAll('&','&amp;')
 const breadcrumb=path ? {'@type':'BreadcrumbList',itemListElement:[
   {'@type':'ListItem',position:1,name:'Dev_Handyman',item:base},
   {'@type':'ListItem',position:2,name:data.name,item:url}
 ]} : null
 return `<title>${htmlTitle}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
${path ? '<link rel="icon" href="./favicon-brand.svg" type="image/svg+xml">' : ''}
<link rel="stylesheet" href="./measurement.css">
<script defer src="./measurement.js"></script>
<meta property="og:type" content="website">
<meta property="og:site_name" content="Dev_Handyman">
<meta property="og:title" content="${htmlTitle}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${base}dev-handyman.png">
<meta property="og:image:alt" content="Dev_Handyman by Muhammad Saad — Websites, mobile apps and automation">
<meta name="twitter:site" content="@ms18833">
<meta name="twitter:creator" content="@ms18833">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':[{url,...data},...(breadcrumb?[breadcrumb]:[])]})}</script>`
}
const home=readFileSync('dist/index.html','utf8')
const title=home.match(/<title>(.+?)<\/title>/)[1]
const desc=home.match(/<meta name="description" content="([^"]+)"/)[1]
writeFileSync('dist/index.html',home.replace(/<title>[\s\S]*?<meta name="description"[^>]*>/,meta('',title,desc,{'@type':'ProfilePage',name:title,mainEntity:owner})))
for(const [slug,service,pageTitle,desc,step,how,work,proof,label,demo,brief] of pages){
 const path=slug+'.html'
 const tags=meta(path,pageTitle+' | Dev_Handyman',desc,{'@type':'Service',name:service,serviceType:service,description:desc,provider:owner})
 const body=`<div class="pair" id="work"><section><small>Example scope</small><h2>${step}</h2><p>${how}</p><p>${related[slug]}</p></section>
 <section><small>Related work</small><h2>${work}</h2><p>${proof}</p><a href="${demo}">${label} ↗</a>${slug==='web-development'?'<p><a href="./z-tour-threejs.html">How Z-Tour filters destinations in 3D</a></p>':slug==='workflow-automation'?'<p><a href="./website-lead-automation.html#demo">Run the lead routing demo</a></p><p><a href="./facebook-automation.html">How I separate approval from scheduling</a></p>':''}</section></div>
 <p>${slug==='mobile-app-development'?'<a href="./flutter-checkout.html">See how I test checkout with two accounts →</a>':'<a href="./form-to-private-crm.html">See how this site handles a CRM outage →</a>'}</p>
 ${clientGuide(slug)}
 <section class="questions"><h2>Before we start</h2>
 ${questions[slug].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>`
 writeFileSync('dist/'+path,layout(slug,tags,desc,body,brief,menu(slug)))
}
const botTitle = 'Facebook Page Bot Demo for Post Approvals | Dev_Handyman'
const botTags = meta('facebook-bot.html', botTitle,
 'Explore Muhammad Saad’s Facebook Page bot, a work in progress for reviewing drafts and planning posts across Pages. Try a simulated approval with sample data.',
 {'@type':'CreativeWork',name:'Facebook Page Bot',creativeWorkStatus:'In development',author:owner})
writeFileSync('dist/facebook-bot.html',layout('facebook-bot',botTags,
 'I’m building a simpler way to plan posts across multiple Facebook Pages. Try reviewing a draft and switching between brands without connecting an account.',
 readFileSync('scripts/facebook-bot.template.html','utf8'),
 'Tell me which step slows your team down. A fictional example is enough. Keep passwords and customer details private.',menu('facebook-bot')))

for(const article of articles){
 const path=article.slug+'.html'
 const tags=meta(path,article.name+' | Dev_Handyman',article.description,{
   '@type':'TechArticle', name:article.name, headline:article.name, description:article.description,
   author:owner, mainEntityOfPage:base+path, inLanguage:'en'
 }).replace('property="og:type" content="website"', 'property="og:type" content="article"')
 writeFileSync('dist/'+path,renderArticle(article,tags,articles.find(a=>a!==article)))
}

writeFileSync("dist/research.html", research(meta,owner))
// Only include public HTML pages that explicitly declare their own canonical URL.
const urls = []
for (const file of readdirSync('dist').filter(f=>f.endsWith('.html')).sort()) {
  const html = readFileSync('dist/'+file,'utf8')
  const url = base + (file==='index.html' ? '' : file)
  if (!html.includes('rel="canonical"')) continue
  if (!html.includes('rel="canonical" href="'+url+'"') || /noindex/i.test(html))
    throw new Error('Check canonical and indexing rules for '+file)
  if (!home.includes('href="./'+file+'"') && file!=='index.html')
    throw new Error('Missing homepage link to '+file)
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])['@graph'][0]
  const person = graph.mainEntity ?? graph.provider ?? graph.author
  if (person?.['@id'] !== base+'#saad' || !person.sameAs.includes('https://x.com/ms18833') ||
      !html.includes('href="https://x.com/ms18833"'))
    throw new Error('Missing developer identity or public X link on '+file)
  urls.push(url)
}
if (!urls.includes(base) || urls.length < pages.length+2+articles.length)
  throw new Error('Incomplete sitemap')
urls.push(base+'devhandyman-crm/', base+'devhandyman-crm/privacy.html')
urls.sort()
writeFileSync('dist/sitemap.txt', urls.join('\n')+'\n')
writeFileSync('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(url=>'  <url><loc>'+url.replaceAll('&','&amp;')+'</loc></url>'),
  '</urlset>', ''
].join('\n'))

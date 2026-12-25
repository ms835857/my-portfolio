import {writeFileSync, readFileSync} from 'node:fs'
const base='https://ms835857.github.io/my-portfolio/'
const links=['https://www.instagram.com/dev_handyman/','https://www.facebook.com/profile.php?id=61597915295888','https://www.linkedin.com/in/muhammad-saad-webdev/','https://github.com/ms835857']
const owner={'@type':'Person','@id':base+'#saad',name:'Muhammad Saad',url:base,brand:{'@type':'Brand',name:'Dev_Handyman',sameAs:links.slice(0,2)},sameAs:links.slice(2)}
const pages=[
  ['web-development','Business websites and portfolio development','Need a website that brings in enquiries?',
   'I build mobile-friendly business websites and portfolios with React and Next.js. I can also repair a contact form or finish an existing design.',
   'A useful first release','A visitor should be able to see your work, understand the service and contact you from a phone. I start with one page and one action. For a portfolio, that might be a project gallery with a quote request that tells you which project caught their eye.',
   'Z-Tour · university project','I built an interactive travel explorer with React, Three.js and D3.js. Visitors can compare destinations by budget, duration and group size. A business catalogue can use the same filtering approach to make a large selection easier to browse.',
   'Try the 3D travel explorer','https://ms835857.github.io/z-tour/','Send your current URL or a design, the pages you need and the action you want visitors to take.'],
  ['workflow-automation','Workflow automation and API integration','Still copying the same details between tools?',
   'I use Python, APIs and webhooks to automate repetitive business tasks, from moving website enquiries into a tracker to preparing weekly reports.',
   'One enquiry, one record','A contact form can check required fields, look for duplicates and send the right person an alert. I test what happens if a service is offline or the same request arrives twice. Your team should be able to identify and retry a failed step.',
   'Building a simpler Facebook content manager','I built an interface around the Meta API to simplify routine content management. Setting up the integration was the hardest part. For a new workflow, I first check whether the tools allow the exact action you need before committing to the build.',
   'Explore the Facebook Page bot','./facebook-bot.html','Tell me which two tools you use, what starts the task and where the result should go. A fictional example is enough. Please keep passwords and customer data private.'],
  ['mobile-app-development','Mobile app development','What does your customer need to do on a phone?',
   'I build mobile apps for everyday business tasks, from managing records to tracking orders. Start with a prototype or get help fixing an existing app.',
   'A first version you can test','For an order tracker, I start with one complete journey. Sign in, place a test order and check its status from another session. Then I test a second account to make sure the first customer’s order stays private.',
   'KisanSaathi · university project','I contributed to a bilingual farming app in English and Urdu. The Flutter prototype combines farm records, expenses and a Firebase store. I checked that two accounts saw separate order histories. The checkout is a prototype and does not process payments.',
   'Browse my project portfolio','./','Describe the main task, who uses it, the devices you need to support and whether you have an existing backend.']
]
const menu=pages.map(([slug,title])=>`<a href="./${slug}.html">${title}</a>`).join(' ')
function meta(path,title,description,data) {
 const url=base+path
 return `<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Dev_Handyman">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${base}dev-handyman.png">
<meta property="og:image:alt" content="Dev_Handyman by Muhammad Saad — Websites, mobile apps and automation">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org',url,...data})}</script>`
}
const home=readFileSync('dist/index.html','utf8')
const title=home.match(/<title>(.+?)<\/title>/)[1]
const desc=home.match(/<meta name="description" content="([^"]+)"/)[1]
writeFileSync('dist/index.html',home.replace(/<title>[\s\S]*?<meta name="description"[^>]*>/,meta('',title,desc,{'@type':'ProfilePage',name:title,mainEntity:owner})))
for(const [slug,service,headline,desc,step,how,work,proof,label,demo,brief] of pages){
 const path=slug+'.html'
 const tags=meta(path,service+' | Dev_Handyman',desc,{'@type':'Service',name:service,description:desc,provider:owner})
 writeFileSync('dist/'+path,`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${tags}<link rel="stylesheet" href="./services.css"></head>
<body><header><a href="./">Dev_Handyman</a> <span>Muhammad Saad</span></header>
<main><p class="tag">${service}</p><h1>${headline}</h1><p class="intro">${desc}</p>
<section><h2>${step}</h2><p>${how}</p></section>
<section><h2>${work}</h2><p>${proof}</p><a href="${demo}">${label} ↗</a></section>
<section class="brief"><h2>Request a project estimate</h2><p>${brief}</p>
<a href="mailto:ms835857@gmail.com?subject=${encodeURIComponent(service)}">Email Muhammad Saad</a> · <a href="${links[0]}">Instagram</a></section>
</main><footer><a href="./">Portfolio</a> ${menu}</footer></body></html>`)
}
const paths=['',...pages.map(([slug])=>slug+'.html'),'facebook-bot.html']
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+paths.map(s=>'  <url><loc>'+base+s+'</loc></url>').join('\n')+'\n</urlset>\n')

const botTitle = 'Facebook Page Bot | Dev_Handyman'
const botTags = meta('facebook-bot.html', botTitle,
 'Explore Muhammad Saad’s Facebook Page bot, a work in progress for reviewing drafts and planning posts across Pages. Try a simulated approval with sample data.',
 {'@type':'CreativeWork',name:'Facebook Page Bot',creativeWorkStatus:'In development',author:owner})
writeFileSync('dist/facebook-bot.html', readFileSync('scripts/facebook-bot.template.html','utf8').replace('<!-- metadata -->',botTags))

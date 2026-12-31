export function research(meta,owner) {
 const name='Research and engineering notes'
 const notes=[
 ['form-to-private-crm','Website integration','When a CRM goes offline','How a saved reference and a delivery receipt keep retries from creating duplicate leads.'],
 ['flutter-checkout','Flutter and Firebase','Two shoppers, one item','What happens when two customers try to buy the last unit at once?'],
 ['z-tour-threejs','Three.js + D3','Filtering a 3D travel map','What happens to a route when a budget filter hides one of its destinations?'],
 ['testing-draft-classifier','AI testing','When a cancelled sale looks like a promotion','A test case for deciding which Facebook drafts need a second look.'],
 ['facebook-automation','Workflow design','Approving a post before scheduling it','How the Facebook Page Bot keeps a suggested caption separate from a publishing decision.']]
 return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 ${meta('research.html','Research & Engineering Notes | Muhammad Saad','Read the Z-Tour study of travel quotes in Pakistan and explore engineering notes on 3D maps, AI testing and Facebook automation.',{'@type':'CollectionPage',name,author:owner})}
 <link rel="stylesheet" href="./fonts/poppins.css"><style>
 *{box-sizing:border-box}body{margin:auto;width:min(1060px,90%);background:#101011;color:#faf7f2;font:16px/1.65 Poppins,system-ui,sans-serif}
 nav,footer{display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;padding:26px 0;border-bottom:1px solid #343437}
 a,small{color:#ffcf78;text-decoration:none}a:hover,a:focus-visible{text-decoration:underline}small{font-size:12px;text-transform:uppercase;letter-spacing:.13em}
 h1,h2,h3{line-height:1.16;letter-spacing:-.035em;text-wrap:balance}h1{font-size:clamp(36px,6vw,76px);max-width:850px;margin:48px 0 36px}h2{font-size:clamp(26px,4vw,42px);margin:16px 0}p{color:#cdcbd0}
 main>section{border:1px solid #383839;border-radius:24px;background:linear-gradient(120deg,#212123 55%,#393129);padding:clamp(20px,4vw,48px);display:grid;grid-template-columns:1.8fr 1fr;align-items:center;gap:6%}
 img{width:91%;display:block;margin:auto;transform:rotate(4deg);box-shadow:0 12px 26px #0007}
 .pdf{display:inline-block;background:#ffcf78;color:#141416;font-weight:600;padding:12px 20px;border-radius:10px;margin:10px 0}
 aside{font-size:13px;color:#bebcc2;margin-top:10px}article{border-top:1px solid #393939;padding:24px 0;display:grid;grid-template-columns:1fr 2fr 2fr;gap:20px}article p,h3{margin:0}article a{color:#fff}h3{font-size:21px}main>h2{margin:48px 0 26px}footer{border-top:1px solid #393939;margin-bottom:60px}
 @media(max-width:720px){main>section,article{grid-template-columns:1fr;gap:14px}img{width:55%;margin:18px auto}nav,footer{font-size:14px}}
 </style></head><body><nav><a href="./">← Dev_Handyman</a>Muhammad Saad</nav>
 <main><h1>Research and<br>engineering notes<span style="color:#ffcf78">.</span></h1>
 <section><div><small>Product research · Z-Tour</small><h2>What travelers need before they pay</h2>
 <p>Two families can book the same number of days in northern Pakistan and pay very different prices. Which details would help them compare the offers?</p>
 <p>Across 13 travel planning questions and 60 Instagram posts from five businesses, one design idea emerged. Give travelers a dated quote that lists what’s included and what changes if a route closes.</p>
 <a class="pdf" href="./z-tour-research.pdf">Read the report ↗</a><aside>PDF · 11 pages · 27 December 2026<br>AI-assisted analysis of selected public sources. The sample cannot establish how common each issue is.</aside></div>
 <a href="./z-tour-research.pdf"><img src="./report-cover.jpg" alt="Open the Z-Tour research PDF"></a></section>
 <h2>Engineering notes</h2>${notes.map(([path,label,title,desc])=>`<article><small>${label}</small><h3><a href="./${path}.html">${title} ↗</a></h3><p>${desc}</p></article>`).join('')}
 <footer><a href="mailto:ms835857@gmail.com">Discuss a project ↗</a><a href="https://x.com/ms18833">Muhammad Saad on X ↗</a></footer></main></body></html>`
}

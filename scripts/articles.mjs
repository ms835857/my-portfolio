import {draftArticles} from './draft-articles.mjs'
import {leadArticle} from './lead-article.mjs'
import {cases} from './cases.mjs'
export const articles = [
  ...cases,
  leadArticle,
  ...draftArticles,
  {
    slug:'z-tour-threejs', topic:'Three.js · D3 · React',
    name:'Filtering a 3D travel graph in Z-Tour',
    description:'A travel search can return a destination with no suitable trip. See how one package-level check keeps a Three.js explorer honest.',
    action:'Explore Z-Tour', target:'https://ms835857.github.io/z-tour/',
    body:`<p>Imagine you have a weekend free and a budget under PKR 30,000. A destination offers a one-day trip for PKR 18,000 and a three-day trip for PKR 45,000. Should its marker stay on the map?</p>
    <p>It has a cheap trip. It has a weekend trip. It has no trip that satisfies both conditions. That distinction shaped the filtering logic in Z-Tour, my university project for exploring travel destinations in Pakistan.</p>
    <h2>Try the two searches</h2>
    <p>These are illustrative prices. Change the budget to see when the destination should appear. In this example a weekend trip lasts two or three days.</p>
    <div class="experiment"><label for="limit">Budget under PKR</label> <select id="limit"><option value="30000">30,000</option><option value="50000">50,000</option></select>
    <div class="route"><span>1 day · 18,000</span><span>3 days · 45,000</span></div>
    <output id="match" aria-live="polite">No matching weekend trip under PKR 30,000.</output></div>
    <script>
      const limit=document.getElementById('limit')
      limit.onchange=()=>{
        const trips=[{days:1,price:18000},{days:3,price:45000}]
        const valid=trips.find(t=>t.days>=2 && t.days<=3 && t.price<Number(limit.value))
        document.getElementById('match').textContent=valid?'Match · 3 days for PKR 45,000.':'No matching weekend trip under PKR 30,000.'
      }
      limit.onchange()
    </script>
    <h2>Make one package pass every test</h2>
    <p>The tempting implementation asks two separate questions about the whole list. Each call to <code>some</code> can succeed on a different row. Here is a simplified example with numeric days and prices.</p>
    <pre><code>// Different trips can satisfy each condition.
trips.some(isWeekend) &amp;&amp; trips.some(inBudget)

// Both conditions must hold for one trip.
trips.some(trip =&gt;
  isWeekend(trip) &amp;&amp; inBudget(trip)
)</code></pre>
    <p>In <a href="https://github.com/ms835857/z-tour/blob/main/src/components/GraphView.jsx">GraphView.jsx</a>, the destination check handles search text, province and category first. The package check then handles budget, duration and group size together. With no packages, a destination can still appear in general browsing. Once a package filter is active, a destination needs an actual match.</p>
    <h2>Keep the map navigable</h2>
    <p>Z-Tour uses React with <code>react-force-graph-3d</code>. Three.js draws the scene. D3 link and charge forces position the nodes. I keep the hub nodes visible as landmarks while filtering destinations. Clicking a node moves the camera toward it over 1.5 seconds.</p>
    <p>The camera target and the camera position have different jobs. For a node at (3, 4, 0), its distance from the origin is 5. A 120-unit offset scales that vector by 25, putting the camera at (75, 100, 0) while it looks at the node. The math needs a separate fallback at the origin, where the direction is undefined. Z-Tour ignores clicks on the centre node.</p>
    <h2>A regression test worth keeping</h2>
    <p>Start with the two example trips. At 30,000 the result should disappear. At 50,000 it should return. Now add a group-size restriction that only the day trip meets. The result should disappear again. That final check catches a bug that a list of individually valid filters can hide.</p>
    <p>I use the same rule for <a href="./web-development.html">business catalogues</a>. If a customer needs a particular size and colour in stock, one available variant must satisfy all three conditions.</p>`
  },
  {
    slug:'facebook-automation', topic:'Python · React · Workflow automation',
    name:'Why my Facebook bot separates approval from scheduling',
    description:'How I model Page-specific draft reviews, dry runs and scheduling confirmations in a Facebook content workflow built with Python and React.',
    action:'Try the approval demo', target:'./facebook-bot.html#example',
    body:`<p>A reviewer approves a bakery’s Friday offer. The editor then switches to a bookshop’s calendar. If a single green check means both “the copy is ready” and “Facebook accepted the post”, the team has two unanswered questions. Where will it appear? Will it appear at all?</p>
    <p>I started working on Facebook Page Bot because I kept switching screens in Meta Business Suite to see which drafts needed attention. Configuring Page access was my first hurdle. It also exposed a design problem. The currently selected Page is a poor substitute for an explicit destination.</p>
    <h2>Give every draft a home</h2>
    <p>My Python and React project separates Page workspaces, including their drafts, media and schedules. New workspaces start paused with dry runs enabled. That gives me a place to check the connection and destination before enabling any live action.</p>
    <p>Consider two fictional Pages with a draft numbered 17. A lookup by draft number alone is ambiguous. The pair <code>(page_id, draft_id)</code> tells the reviewer which draft they are looking at. The server also needs to check that the reviewer can act on that Page.</p>
    <h2>What each state means</h2>
    <dl class="experiment"><dt>Draft → In review</dt><dd>The writer asks someone to check the copy.</dd>
    <dt>In review → Approved</dt><dd>The reviewer accepts this version. No publishing time has been confirmed.</dd>
    <dt>Approved → Dry run complete</dt><dd>The simulation ends here. No request goes to Facebook.</dd>
    <dt>Live scheduling → Confirmed</dt><dd>A separate live workflow needs evidence from Meta for the intended Page and time. The browser demo cannot reach this state.</dd></dl>
    <h2>Handle the uncertain case</h2>
    <p>Suppose a scheduling request times out. The remote system may have accepted it before the response was lost. An immediate retry risks creating a duplicate. Here is the decision rule I would use for a production integration, shown as pseudocode.</p>
    <pre><code>if destination_changed or copy_changed:
    return REQUIRE_REVIEW
if paused or dry_run:
    return PREVIEW_ONLY
if previous_attempt_is_uncertain:
    return CHECK_REMOTE_SCHEDULE
return READY_TO_REQUEST</code></pre>
    <p>“Ready to request” still leaves a step to do. Record the intended destination, version and time, then compare them with the returned scheduling evidence. If the result is unclear, leave the item available for investigation.</p>
    <h2>Test two Pages without connecting an account</h2>
    <ol><li>Open the <a href="./facebook-bot.html#example">interactive review</a>. Send Oak Studio’s draft for review and approve it.</li>
    <li>Switch to Cedar Books. Its draft should still be waiting for review.</li>
    <li>Return to Oak Studio. Its approval should still be there. Simulate scheduling and check the final message.</li></ol>
    <p>The example keeps state in this browser tab until reload. It uses fictional posts and makes no live publishing calls. The full project is still in development. I’m working on clearer connection warnings and easier mobile review.</p>
    <p>The same separation helps when <a href="./workflow-automation.html">automating a business workflow</a>. Approving a quote and delivering it to a customer are two events. Each deserves its own evidence.</p>`
  }
]
export function renderArticle(a, tags, other) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  ${tags}
  <link rel="preload" as="font" href="./fonts/poppins-latin-600-normal.woff2" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="./fonts/poppins.css"><link rel="stylesheet" href="./services.css"><link rel="stylesheet" href="./articles.css">
  </head><body><header><a class="brand" href="./"><img src="./assets/images/my-avatar.png" width="200" height="196" alt=""><span>Dev_Handyman<small>Muhammad Saad</small></span></a><nav><a href="./">Portfolio ↗</a></nav></header>
  <main class="reading"><div class="tag">${a.topic}</div><h1>${a.name}</h1>
  <p class="credit">By Muhammad Saad · Dev_Handyman · <a href="https://x.com/ms18833" rel="me">@ms18833 on X</a></p>
  ${a.body}
  <div class="actions"><a class="primary" href="${a.target}">${a.action} ↗</a><a href="mailto:ms835857@gmail.com?subject=${encodeURIComponent(a.name)}">Discuss a project ↗</a></div>
  <aside><small>More from Dev_Handyman</small><br><a href="./${other.slug}.html">${other.name} →</a></aside></main></body></html>`
}

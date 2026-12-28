export const draftArticles = [{
  slug:'ai-draft-review',topic:'Facebook Page Bot · Interactive prototype',
  name:'AI draft review for Facebook Pages',
  description:'Try a browser-based classifier that suggests checks for Facebook drafts. Change a price or switch Pages to see when a post needs fresh approval.',
  action:'Explore the Page Bot',target:'./facebook-bot.html',
  body:`<p>A shop owner approves a 15% discount. A teammate changes it to 50% while preparing the post. Both drafts look like promotions. Which one did the owner sign off on?</p>
  <p>I built an approval check into my Facebook Page Bot. In this prototype I’ve added a small machine learning model to suggest what the owner should check first. Try approving the offer, then change the number or switch Pages.</p>
  <div class="experiment inbox" id="review">
  <small>01 / Choose a fictional post</small>
  <div class="lead-row"><button data-draft="Save 15 percent on prints until Sunday">Offer</button><button data-draft="Join our evening workshop at 6 PM">Workshop</button><button data-draft="Our studio hours have changed">Hours</button><button data-draft="Workshop tickets are half price">Mixed</button></div>
  <label>Facebook Page<select id="page"><option>Oak Studio</option><option>Cedar Books</option></select></label>
  <label>Draft text<textarea id="draft" rows="3" maxlength="600" autocomplete="off">Save 15 percent on prints until Sunday</textarea></label>
  <small>02 / Suggested review</small>
  <div aria-live="polite"><strong id="intent"></strong><div id="signals"></div><p id="checks"></p></div>
  <small>03 / Human decision</small>
  <div class="lead-row"><button class="primary" id="approve" disabled>Approve locally</button></div>
  <output id="decision"></output>
  <details id="handoff" hidden><summary>Inspect approval record</summary><pre id="record"></pre></details>
  <noscript>Enable JavaScript to run this example.</noscript>
  <p>Use fictional text. Everything runs in this tab. Nothing is sent to Facebook. Reload to clear the approval.</p></div>
  <script type="module" src="./draft-review.js"></script>
  <h2>Why one number matters</h2>
  <p>The classifier ignores digits. Change 15 to 50 and the suggested checklist stays the same. The approval check reads the entire text, including digits, and the Page you selected. The short code beside the decision shows the first ten characters of its fingerprint. The comparison uses all 64.</p>
  <p>Switch back to the exact approved draft and Page before approving anything else. The approval matches again. This demo remembers a single approval in memory. My bot stores a record for each draft and checks the reviewer, time and automation settings before an action can proceed.</p>
  <h2>Where this fits into a business</h2>
  <p>A studio manager could review offers for prices and workshop posts for missing booking details. The checklist is a prompt for that person. It cannot verify a price or look up a booking link. A production integration would also enforce access on the server and record the publishing response separately.</p>
  <p>See <a href="./testing-draft-classifier.html">where the model gets a sale wrong</a> or walk through the <a href="./facebook-bot.html#example">two-Page approval workflow</a>.</p>`
},{
  slug:'testing-draft-classifier',topic:'Machine learning · JavaScript',
  name:'Testing a text classifier with a cancelled sale',
  description:'Reproduce a naive Bayes classification error in JavaScript and see how to test uncertain inputs and approval changes separately.',
  action:'Try the classifier',target:'./ai-draft-review.html#review',
  body:`<p>Paste “This is not a sale. No discount today.” into my <a href="./ai-draft-review.html#review">Facebook draft reviewer</a>. It suggests a promotion checklist. A human sees a correction. That failure is a useful test of what a model should be allowed to do.</p>
  <h2>How the model learns</h2>
  <p>I used 18 fictional English posts, six each for promotions, events and updates. The browser builds a vocabulary and counts each word once per training post. Each class starts equally likely. For every familiar word, the model adds a log score to each class.</p>
  <pre><code>score += Math.log(
  (wordCountInClass + 1) /
  (totalTokensInClass + vocabularySize)
)</code></pre>
  <p>Adding one gives an unseen word within a class a finite score. The model drops words outside its vocabulary. In the cancelled sale, “sale” and “discount” both support Promotion. The training set never taught it “no” or “not”, and the model ignores word order.</p>
  <h2>Three probes to repeat</h2>
  <ol><li><strong>“Purple skies”</strong> has no familiar words. The result is manual review.</li>
  <li><strong>“Workshop tickets are half price”</strong> mixes event and offer language. It also goes to manual review.</li>
  <li><strong>“This is not a sale. No discount today.”</strong> clears both checks and still gets the intent wrong. Use it as a regression case when testing a replacement model.</li></ol>
  <p>The suggested class needs two supporting words and a log score lead of at least log(2). These are prototype settings. I would measure missed corrections and unnecessary reviews against a separate, labelled set of real posts before using them on a team.</p>
  <h2>Test approval independently</h2>
  <p>Approve the 15 percent offer and replace 15 with 50. The class stays the same. The exact approval fingerprint changes. Keeping those assertions separate lets me replace the model without giving it publishing authority.</p>
  <p>Run <code>node --test scripts/draft.test.mjs</code> with Node 22 from the <a href="https://github.com/ms835857/my-portfolio/blob/master/scripts/draft.test.mjs">test repository</a>. The <a href="https://github.com/ms835857/my-portfolio/blob/master/public/draft-model.js">model and all training examples</a> fit in one module. See also <a href="./facebook-automation.html">why scheduling needs its own record</a>.</p>`
}]

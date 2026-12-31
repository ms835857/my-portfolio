export const cases = [
 {
  slug:'form-to-private-crm',topic:'Case study · Website integration',
  name:'What happens when a CRM goes offline?',
  description:'How the Dev_Handyman contact form saves enquiries while the CRM is offline and prevents a retried delivery from creating a second lead.',
  target:'./workflow-automation.html',action:'Plan a CRM integration',
  body:`<p>A visitor presses Send. The form accepts the project brief, but the connection breaks before the CRM can confirm delivery. Should the visitor type it all again?</p>
  <p>For my own portfolio, I wanted the form to give a useful answer even when the private CRM was unavailable. I also wanted to keep the dashboard off the public internet.</p>
  <h2>Two confirmations, two different promises</h2>
  <p>The public form accepts a validated brief into a temporary Cloudflare D1 queue. At this point the visitor has a reference. The message is saved, but nobody has necessarily read it.</p>
  <p>A scheduled importer on Oracle checks for waiting briefs. It saves the activity, inbox event and receipt in one database transaction. Only after that succeeds does it tell the queue to clear the message. The CRM prepares a draft for review. It never sends a reply on its own.</p>
  <h2>The most useful test was a repeat delivery</h2>
  <p>I used a fictional enquiry and a separate test database. I replayed the delivery and checked the receipt before acknowledging it. The second pass recognised the original request, so it did not create another task. There was no test lead in the working inbox.</p>
  <p>That test covers a repeated delivery. Two different requests from the same person should still reach the team. There is a trade-off here. This form suppresses identical submissions for a day, so someone deliberately repeating the same wording should use the original reference to follow up.</p>
  <h2>How to test your own form</h2>
  <p>Ask your developer to show you the saved reference, the matching CRM entry and the result of a retry in a test environment. If the form reports success before anything is saved, fix that first.</p>
  <p><a href="./website-lead-automation.html#demo">Try a simulated outage</a> without sending any details, or <a href="./web-development.html">review contact form repairs</a> if the problem starts on the website.</p>`
 },
 {
  slug:'flutter-checkout',topic:'Case study · Flutter and Firebase',
  name:'Two shoppers, one item left in stock',
  description:'A Flutter checkout case study from KisanSaathi. Test simultaneous orders, protect order history and keep a receipt accurate after a price change.',
  target:'./mobile-app-development.html',action:'Discuss a mobile app fix',
  body:`<p>Two customers see the same product in stock. Both tap Confirm before either phone refreshes. Disabling the button after the first tap helps on one phone. It does nothing about the other shopper.</p>
  <p>I worked on KisanSaathi, a bilingual university project with a Flutter storefront. The checkout records a cash-on-delivery order for testing. It does not collect money or arrange delivery.</p>
  <h2>Decide at checkout</h2>
  <p>The store checks the order and inventory change together in Firestore. A successful purchase must match the catalogue and reduce the available stock. If the last unit is gone, a second purchase cannot rely on the old count still displayed on the screen.</p>
  <h2>What the two-account test checks</h2>
  <p>The emulator test starts with two signed-in shoppers and one remaining unit. It submits both orders and expects exactly one to succeed. It then checks whether the successful shopper can read the order and whether the other account is denied access to that same record.</p>
  <p>That last check matters even if the order list looks correct. Filtering a list in Flutter can hide a record on screen without preventing another account from reading it directly.</p>
  <h2>Keep yesterday’s receipt accurate</h2>
  <p>A shop owner may change a product price tomorrow. The order keeps the names and price from checkout, so the receipt still describes what the buyer agreed to. For a bilingual store, check that the same order remains understandable after switching languages.</p>
  <p>When reporting a checkout bug, include the device, the last successful step and the expected stock count. Use fictional order details. <a href="./#contact">Send a short bug report</a> and I can scope a reproducible test.</p>`
 }
]

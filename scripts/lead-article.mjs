import {demo} from "./lead-demo.mjs"
export const leadArticle = {
  slug:'website-lead-automation',
  topic:'Automation · Webhooks · CRM',
  name:'How to send website leads to a CRM without duplicates',
  description:'Try a working lead-routing demo. See how to capture an enquiry, recognise a repeated webhook and recover a failed CRM transfer without losing a real customer.',
  action:'Review the handover checklist',target:'./workflow-automation.html#lead-checklist',
  body:`<p>Need a website form connected to your CRM? I can trace a missing enquiry, repair the webhook and test a retry with your team. <a href="./#contact">Request a quote for one form and one destination</a>.</p><p>A customer asks for a website quote. Your form sends the request twice because the first reply times out. The next morning the same customer asks for help with a mobile app. How many follow-ups should the team see?</p>
  <p><strong>One contact, two enquiries, two tasks.</strong> The repeated delivery is noise. The second project is real work. That’s why I keep the contact, the enquiry and the delivery attempt separate.</p>
  <p><a href="#demo">Try the lead routing demo ↓</a></p>
  ${demo}
  <p><a href="./form-to-private-crm.html">See the implementation behind my portfolio contact form</a>.</p><h2>Three records, three jobs</h2>
  <p>A contact tells you who is asking. A submission ID identifies one request. A delivery attempt tells you whether the request reached its destination. An email address on its own cannot answer all three questions.</p>
  <p>For example, a form can generate a stable ID when it accepts a quote request. Each retry carries that same ID. A fresh submission gets a fresh ID, even when the person, budget and message are identical.</p>
  <h2>What should happen when the CRM is offline?</h2>
  <p>Keep the request in a durable queue before acknowledging it. Send the CRM a stable external reference and record the result. If the connection fails before sending, retry the queued item. If the CRM may have saved it before the timeout, first look it up by that reference. Without reliable confirmation, flag it for review.</p>
  <pre><code>receive(source, submission_id, enquiry)
  key = (source, submission_id)
  save_once(key, enquiry)
  enqueue_once(key)

deliver(key)
  contact = find_or_create_contact()
  upsert_enquiry(key, contact)
  create_follow_up_once(key, owner)</code></pre>
  <p>This is pseudocode. In a live service I’d write the submission and its queue entry in the same database transaction, enforce unique keys and check the CRM’s retry guarantees. If two workers receive the same request simultaneously, a database constraint can prevent both from creating a task.</p>
  <h2>Route the request to a person</h2>
  <p>A website quote goes to Web, a mobile prototype goes to Mobile and an integration request goes to Automation. Each task needs an owner and a clear next action. If an address is missing, hold the enquiry for correction before creating a customer record.</p>
  <p>Before launch, I’d ask the business to test one genuine repeat customer and one simulated outage. You can use my <a href="./workflow-automation.html#lead-checklist">lead routing checklist</a> or <a href="./web-development.html#project-checklist">trace a missing form email</a> to isolate the faulty step.</p>`
}

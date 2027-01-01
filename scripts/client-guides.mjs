// Render the full guidance in HTML so the checklists also work offline.
const guides = {
  'reverse-engineering': [
    'What if the original developer has left?',
    'A working screen and a sample export can give us a starting point. I separate observed behaviour from assumptions and record what still needs a test.',
    'Prepare one example for a rebuild',
    ['Choose the task that costs your team the most time.', 'Record the app version and the steps you took.', 'Use fictional data to capture one normal result and one exception.', 'Decide which details must match and which can change.'],
    'Example acceptance test: an imported order keeps its original total, even when one line is refunded.'
  ],
  'web-development': [
    'Why does my contact form say “sent” when no email arrives?',
    'A success message can mean the website accepted the form while the notification failed later. I trace a test enquiry from the browser to the server, then check the mail provider and the destination inbox.',
    'Contact form repair checklist',
    ['Send a fictional enquiry with a unique subject from a phone. Record the time and time zone.',
     'Confirm the server received it. If it did, check the recipient address and delivery log.',
     'Check the intended inbox and spam folder. Reply to the test message to verify the reply address.',
     'If the form also feeds a CRM, check that the lead arrives once and goes to the correct person.'],
    'A repair request can start with the public page URL and the time of a failed test. Keep passwords and private messages out of the email. For CRM issues, try the <a href="./workflow-automation.html#lead-checklist">lead routing checklist</a>.'
  ],
  'workflow-automation': [
    'How do you connect a website form to a CRM?',
    'I map the form fields to the customer record, choose a rule for duplicate submissions and assign each enquiry to a person. An API or webhook can carry the data. A failed transfer needs a visible retry path.',
    'Lead routing checklist',
    ['Submit a fictional enquiry and check the name, email and source on the new CRM record.',
     'Replay the same submission. Confirm that one enquiry creates one task and one notification.',
     'Send a different request from the same contact. Keep the new request visible on their record.',
     'Test a missing email address. Check that the reviewer can see what needs correcting.',
     'Simulate an outage in a test environment. Restore the connection and retry once without duplicating the record.'],
    'Use a sandbox or a test list with customer emails turned off. These boxes track your manual checks on this page only. They never connect to your CRM.'
  ],
  'mobile-app-development': [
    'Should I start with a clickable prototype or a working app?',
    'Choose a clickable prototype to test whether people understand a booking or checkout flow. Choose a working app build when the decision depends on real sign-in, data syncing or device features.',
    'Mobile app prototype checklist',
    ['Give a tester one goal, such as changing a booking, without showing them which buttons to press.',
     'Check whether they can go back, correct the date and see the updated confirmation.',
     'Record the first step where they need help and revise that screen before adding features.',
     'For a working build, repeat the task after losing connectivity and verify the saved result after restarting.'],
    'For an estimate, tell me which decision the prototype needs to settle, who will test it and which phones they use.'
  ]
}
export function clientGuide(slug) {
  const [question,answer,title,items,note] = guides[slug]
  const id = slug==='workflow-automation'?'lead-checklist':'project-checklist'
  const aiGuide = slug === 'workflow-automation' ? `
    <section id="ai-automation">
      <h2>When does AI automation make sense for a small business?</h2>
      <p>Use a rule when the input is predictable. If a customer selects “Request a quote”, a webhook can send the form straight to sales. AI can help when the request arrives as a paragraph and someone has to interpret it.</p>
      <div class="pair">
        <section><small>Example enquiry</small><h3>One message, two tasks</h3>
          <p>“We need a booking page by Friday. Can you also check why our existing contact form stopped sending emails?”</p>
          <p>An AI assistant could suggest two labels, website development and urgent support. A person confirms the deadline and checks the fault before promising a fix.</p>
        </section>
        <section><small>First pilot</small><h3>Test before handing over decisions</h3>
          <p>Start with anonymised examples your team has already classified. Compare the suggested labels with your answers, count missed requests and send unclear cases for review.</p>
          <p><a href="./ai-draft-review.html#review">Try AI draft review for Facebook Pages</a> and see <a href="./testing-draft-classifier.html">how the model handles mixed messages</a>.</p><p>Keep duplicate detection and retries in code. <a href="./website-lead-automation.html#demo">Try those rules in the CRM simulator</a>. The demo uses sample data and makes no AI calls.</p>
        </section>
      </div>
      <p>For a similar review process, see <a href="./facebook-bot.html">my Facebook Page Bot prototype</a> and <a href="./facebook-automation.html">how approval works before scheduling</a>.</p>
    </section>` : ''
  return `${aiGuide}<section class="guide" id="${id}">
    <h2>${question}</h2><p>${answer}</p>
    <fieldset><legend>${title}</legend>
      ${items.map((item,i)=>`<div><input type="checkbox" id="task-${i}"><label for="task-${i}">${item}</label></div>`).join('')}
    </fieldset><p>${note}</p>
  </section>`
}

// Render the full guidance in HTML so the checklists also work offline.
const guides = {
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
  return `<section class="guide" id="${id}">
    <h2>${question}</h2><p>${answer}</p>
    <fieldset><legend>${title}</legend>
      ${items.map((item,i)=>`<div><input type="checkbox" id="task-${i}"><label for="task-${i}">${item}</label></div>`).join('')}
    </fieldset><p>${note}</p>
  </section>`
}

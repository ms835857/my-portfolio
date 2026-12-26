export const demo = `<section class="experiment inbox" id="demo" aria-label="Lead routing simulator">
  <small>Interactive demo · Fictional data</small>
  <h2>Test your enquiry flow</h2>
  <p>Send a website request, replay it, then change the project to Mobile and send again. Switch the CRM offline to test recovery.</p>
  <noscript>Enable JavaScript to use the simulator.</noscript>
  <div id="sim" hidden>
    <div class="lead-row">
      <label>Customer<select id="customer"><option>Alex</option><option>Sam</option><option>Missing email</option></select></label>
      <label>Project<select id="service"><option>Web</option><option>Mobile</option><option>Automation</option></select></label>
    </div>
    <div class="lead-row">
      <button id="new-lead" class="primary">Send enquiry</button>
      <button id="replay" disabled>Replay last delivery</button>
    </div>
    <div class="lead-row">
      <label><input id="offline" type="checkbox"> CRM offline</label>
      <button id="retry" disabled>Retry queued</button>
    </div>
    <div id="totals"></div>
    <output id="receipt" role="status">Ready for the first enquiry.</output>
    <h3>Follow-up tasks</h3>
    <ul id="tasks"></ul>
    <button id="clear-leads">Reset demo</button>
  </div>
  <p>Everything runs in this tab with fictional records. Reloading clears the queue. No customer details, emails or CRM requests are sent.</p>
  <script src="./lead-demo.js" defer></script>
</section>`

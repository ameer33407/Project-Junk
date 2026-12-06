// Jobber owns form submission and lead records. Never count a link click as a submitted lead.
const jobberBase = "https://clienthub.getjobber.com/hubs/03c872ca-da12-4179-b158-5581e8494263/public/requests/5261193/new?utm_source=website&utm_medium=referral&utm_campaign=project_junk_quote";
const campaignKeys = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content'];
const incoming = new URLSearchParams(window.location.search);
document.querySelectorAll('.jobber-link').forEach((link, index) => {
 const destination = new URL(jobberBase);
 // Preserve campaign attribution only; never copy names, emails or arbitrary URL fields.
 campaignKeys.forEach(key => { const value = incoming.get(key); if (value) destination.searchParams.set(key, value.slice(0, 200)); });
 link.href = destination.href;
 link.dataset.placement ||= 'quote-link-' + (index + 1);
 link.addEventListener('click', () => {
  if (typeof window.gtag === 'function') window.gtag('event', 'jobber_request_open', {link_placement: link.dataset.placement, transport_type: 'beacon'});
 });
});

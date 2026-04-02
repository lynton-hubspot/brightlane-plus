const Accordion = window.Accordion.default;
const events = document.querySelectorAll('.timeline-event');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    entry.target.classList.toggle('visible', entry.isIntersecting);
  });
}, {
  rootMargin: '0px',
  threshold: 0.33
});

events.forEach(event => {
  observer.observe(event);

  const accordion = event.querySelector('details');

  if (accordion) new Accordion(accordion);
});

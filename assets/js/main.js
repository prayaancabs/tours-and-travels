(function(){
  const navbar = document.getElementById('siteNavbar');
  const onScroll = () => navbar && navbar.classList.toggle('scrolled', window.scrollY > 16);
  onScroll();
  window.addEventListener('scroll', onScroll, {passive:true});

  document.querySelectorAll('form[data-prevent-submit="true"]').forEach(form => {
    form.addEventListener('submit', event => event.preventDefault());
  });

  const revealItems = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    revealItems.forEach(item => item.classList.add('show'));
  } else if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:.10, rootMargin:'0px 0px -35px 0px'});
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('show'));
  }
})();

// Open native date/time pickers from the entire input, not just the icon.
// Delegation also covers fields added dynamically by the booking forms.
document.addEventListener('click', function (event) {
  if (event.button !== undefined && event.button !== 0) return;
  const input = event.target.closest?.('input[type="date"], input[type="time"], input[type="datetime-local"]');
  if (!input || input.disabled || input.readOnly) return;
  if (typeof input.showPicker !== 'function') return; // Keep native behavior on older browsers.
  try {
    input.focus({preventScroll:true});
    input.showPicker();
    event.preventDefault(); // Avoid opening the native icon picker a second time.
  } catch (_) {
    // Unsupported or restricted browser: retain the original native click behavior.
  }
}, true);

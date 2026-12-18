(function () {
  const mount = document.getElementById('site-footer');
  if (!mount) return;

  const path = window.location.pathname.toLowerCase();
  const isMettupalayam = path.includes('/mettupalayam/');
  const isPollachi = path.includes('/pollachi/');
  const isTiruppur = path.includes('/tiruppur/');
  const isPalakkad = path.includes('/palakkad/');
  const locationSection = isMettupalayam ? 'mettupalayam' : (isPollachi ? 'pollachi' : (isTiruppur ? 'tiruppur' : (isPalakkad ? 'palakkad' : 'coimbatore')));
  const rootBase = locationSection === 'coimbatore' ? '.' : '..';
  const sectionBase = '.';
  const homeUrl = `${sectionBase}/index.html`;
  const servicesUrl = `${sectionBase}/services.html`;
  const packagesUrl = `${sectionBase}/tour-packages.html`;
  const pilgrimageUrl = `${sectionBase}/pilgrimage-tour-packages.html`;
  const fleetsUrl = `${sectionBase}/our-fleets.html`;
  const aboutUrl = `${sectionBase}/about.html`;
  const actionUrl = `${sectionBase}/index.html#booking`;
  const privacyUrl = `${sectionBase}/privacy-policy.html`;
  const deleteUrl = `${sectionBase}/delete-account.html`;
  const areaName = isMettupalayam ? 'Mettupalayam' : (isPollachi ? 'Pollachi' : (isTiruppur ? 'Tiruppur' : (isPalakkad ? 'Palakkad' : 'Coimbatore')));

  mount.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-topline">
          <div>
            <span class="footer-kicker">Prayaan Cabs · ${areaName}</span>
            <h3>Professional travel, handled properly.</h3>
          </div>
          <div class="footer-top-actions">
            <a href="tel:+919500530043"><i class="bi bi-telephone-fill"></i> Call Reservations</a>
            <a class="footer-wa" href="https://wa.me/919500530043?text=Hello%20Prayaan%20Cabs%2C%20I%20need%20cab%20service." target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> WhatsApp</a>
          </div>
        </div>

        <div class="footer-grid">
          <div class="footer-about">
            <a class="footer-brand" href="${homeUrl}"><img src="${rootBase}/images/Logo.png" alt="Prayaan Cabs logo"></a>
            <p>Premium cab rentals, tour packages, airport transfers and corporate travel support across South India.</p>
            <h5 class="footer-area-heading">Service Areas</h5>
            <div class="footer-service-tags footer-area-tags">
              <a href="${rootBase}/tour-packages.html">Coimbatore</a>
              <a href="${rootBase}/mettupalayam/tour-packages.html">Mettupalayam</a>
              <a href="${rootBase}/pollachi/tour-packages.html">Pollachi</a>
              <a href="${rootBase}/tiruppur/tour-packages.html">Tiruppur</a>
              <a href="${rootBase}/palakkad/tour-packages.html">Palakkad</a>
            </div>
          </div>
          <div>
            <h5>Company</h5>
            <a href="${homeUrl}">Home</a>
            <a href="${servicesUrl}">Services</a>
            <a href="${packagesUrl}">Tour Packages</a>
            <a href="${pilgrimageUrl}">Pilgrimage Tours</a>
            <a href="${fleetsUrl}">Our Fleets</a>
            <a href="${aboutUrl}">About Us</a>
          </div>
          <div>
            <h5>Support</h5>
            <a href="${privacyUrl}">Privacy Policy</a>
            <a href="${deleteUrl}">Delete Account</a>
            <a href="${actionUrl}">Book Online</a>
          </div>
          <div class="footer-contact">
            <h5>Contact</h5>
            <p><i class="bi bi-telephone-fill"></i><a href="tel:+919500530043">+91 95005 30043</a></p>
            <p><i class="bi bi-envelope-fill"></i><a href="mailto:prayaancabs@gmail.com">prayaancabs@gmail.com</a></p>
            <p><i class="bi bi-geo-alt-fill"></i><span>6/391 B, Near SBIOA School, Sathyabhama Nagar, Pattanam, Coimbatore - 641016</span></p>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© 2026 Prayaan Cabs. All Rights Reserved.</span>
          <span>Designed &amp; Developed by <a href="https://marcinmind.in" rel="noopener" target="_blank">Marc in Mind Technologies</a></span>
        </div>
      </div>
    </footer>

    <nav class="bottom-contact-bar" aria-label="Quick navigation">
      <button class="quick-mobile-only quick-menu" type="button" data-bs-toggle="offcanvas" data-bs-target="#mobileMenu" aria-controls="mobileMenu" aria-label="Open site menu" aria-expanded="false"><svg class="quick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M4 6h16M4 12h16M4 18h16"/></svg><span>Menu</span></button>
      <a class="quick-mobile-only quick-mail" href="mailto:prayaancabs@gmail.com" aria-label="Email Prayaan Cabs"><svg class="quick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3 7 9 6 9-6"/></svg><span>Mail</span></a>
      <a class="quick-whatsapp" href="https://wa.me/919500530043?text=Hello%20Prayaan%20Cabs%2C%20I%20need%20cab%20service." rel="noopener" target="_blank" aria-label="Chat on WhatsApp"><svg class="quick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.8 11.7a8.8 8.8 0 0 1-13 7.7L3 21l1.6-4.7A8.8 8.8 0 1 1 20.8 11.7Z"/><path d="M8.3 7.5c-.5.1-1 .8-.9 1.8.3 3.2 3.4 6.3 6.6 6.6 1 .1 1.7-.4 1.8-.9l.2-1.1-2.6-1.3-.8 1a8.2 8.2 0 0 1-2.9-2.9l1-.8-1.3-2.6-1.1.2Z"/></svg><span>WhatsApp</span></a>
      <a class="quick-call" href="tel:+919500530043" aria-label="Call Prayaan Cabs"><svg class="quick-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 3H4.8C3.8 3 3 3.9 3 5c0 8.8 7.2 16 16 16 1.1 0 2-.8 2-1.8V17l-5-2.1-1.6 2.1a14.5 14.5 0 0 1-7.4-7.4L9.1 8 7 3Z"/></svg><span>Call</span></a>
    </nav>`;
  // Keep the fixed contact bar outside the footer and its possible containing blocks.
  const bar = mount.querySelector('.bottom-contact-bar');
  if (bar) {
    document.body.appendChild(bar);
    document.body.classList.add('has-quick-nav');
    const menu = document.getElementById('mobileMenu');
    const menuButton = bar.querySelector('.quick-menu');
    if (menu && menuButton) {
      menu.addEventListener('shown.bs.offcanvas', () => menuButton.setAttribute('aria-expanded','true'));
      menu.addEventListener('hidden.bs.offcanvas', () => menuButton.setAttribute('aria-expanded','false'));
    }
    const mobile = window.matchMedia('(max-width: 991.98px)');
    const viewport = window.visualViewport;
    let frame = 0;
    const syncContact = () => {
      frame = 0;
      if (!mobile.matches || !viewport || Math.abs(viewport.scale - 1) > 0.01) {
        bar.style.removeProperty('--contact-viewport-offset');
        return;
      }
      // Correct only overlap with the visible viewport; do not double-count safe-area padding.
      const prior = parseFloat(bar.style.getPropertyValue('--contact-viewport-offset')) || 0;
      const visibleBottom = viewport.offsetTop + viewport.height;
      const offset = Math.max(0, Math.round(bar.getBoundingClientRect().bottom + prior - visibleBottom));
      if (Math.abs(offset - prior) >= 1) bar.style.setProperty('--contact-viewport-offset', offset + 'px');
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(syncContact);
    };
    if (viewport) {
      viewport.addEventListener('resize', schedule, {passive:true});
      viewport.addEventListener('scroll', schedule, {passive:true});
    }
    window.addEventListener('resize', schedule, {passive:true});
    window.addEventListener('pageshow', schedule);
    window.addEventListener('load', schedule, {once:true});
    schedule();
  }
})();

/* ============================================================
   TECHNOMASTERS LIMITED — Shared Components (nav + footer)
   ============================================================ */

function getActivePage() {
  const path = window.location.pathname.split('/').pop();
  const map = {
    'index.html': 'home', '': 'home',
    'about.html': 'about',
    'services.html': 'services',
    'tenders.html': 'tenders',
    'compliance.html': 'compliance',
    'portfolio.html': 'portfolio',
    'contact.html': 'contact'
  };
  return map[path] || 'home';
}

function navLink(page, label, file) {
  const active = getActivePage() === page ? ' class="active"' : '';
  return `<li><a href="${file}"${active}>${label}</a></li>`;
}

function renderNav() {
  const root = getActivePage() === 'home' ? '' : '../';
  document.getElementById('nav-placeholder').innerHTML = `
    <nav>
      <div class="nav-inner">
        <a class="logo" href="${root}index.html">
          <div class="logo-icon">T</div>
          <div>
            <div class="logo-text">Techno<span>masters</span></div>
            <span class="logo-sub">Limited</span>
          </div>
        </a>
        <ul class="nav-links" id="nav-links">
          ${navLink('home',       'Home',       root+'index.html')}
          ${navLink('about',      'About Us',   root+'pages/about.html')}
          ${navLink('services',   'Services',   root+'pages/services.html')}
          ${navLink('tenders',    'Tenders',    root+'pages/tenders.html')}
          ${navLink('compliance', 'Compliance', root+'pages/compliance.html')}
          ${navLink('portfolio',  'Portfolio',  root+'pages/portfolio.html')}
          ${navLink('contact',    'Contact',    root+'pages/contact.html')}
        </ul>
        <a class="nav-cta" href="${root}pages/contact.html">Request Quote</a>
        <div class="hamburger" onclick="toggleMenu()">
          <span></span><span></span><span></span>
        </div>
      </div>
    </nav>`;
}

function renderFooter() {
  const root = getActivePage() === 'home' ? '' : '../';
  document.getElementById('footer-placeholder').innerHTML = `
    <footer>
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="footer-brand-name">Techno<span>masters</span> Limited</div>
            <p class="footer-desc">Reliable supply and procurement solutions for government, NGOs, and private sector clients across Kenya. Registered, compliant, and built to deliver.</p>
          </div>
          <div class="footer-col">
            <h5>Navigation</h5>
            <ul>
              <li><a href="${root}index.html">Home</a></li>
              <li><a href="${root}pages/about.html">About Us</a></li>
              <li><a href="${root}pages/services.html">Services</a></li>
              <li><a href="${root}pages/tenders.html">Tenders</a></li>
              <li><a href="${root}pages/compliance.html">Compliance</a></li>
              <li><a href="${root}pages/portfolio.html">Portfolio</a></li>
              <li><a href="${root}pages/contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h5>Key Categories</h5>
            <ul>
              <li><a href="${root}pages/services.html">Construction Materials</a></li>
              <li><a href="${root}pages/services.html">Hardware &amp; Tools</a></li>
              <li><a href="${root}pages/services.html">Electrical &amp; Solar</a></li>
              <li><a href="${root}pages/services.html">Plumbing &amp; Sanitary</a></li>
              <li><a href="${root}pages/services.html">ICT Equipment</a></li>
              <li><a href="${root}pages/services.html">PPE &amp; Safety</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h5>Contact</h5>
            <ul>
              <li><a href="tel:+254700000000">+254 700 000 000</a></li>
              <li><a href="mailto:info@technomastersltd.co.ke">info@technomastersltd.co.ke</a></li>
              <li><a>Industrial Area, Nairobi</a></li>
              <li><a href="https://wa.me/254700000000" target="_blank">💬 WhatsApp Us</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="footer-copy">© 2024 Technomasters Limited. All rights reserved.</div>
          <div class="footer-reg">Reg. No: PVT/2014/XXXXX &nbsp;|&nbsp; PIN: P051XXXXXXX &nbsp;|&nbsp; VAT Reg: VAT/XXXXXXXXX</div>
        </div>
      </div>
    </footer>`;
}

function toggleMenu() {
  const links = document.getElementById('nav-links');
  const isOpen = links.getAttribute('data-open') === 'true';
  if (isOpen) {
    links.removeAttribute('style');
    links.removeAttribute('data-open');
  } else {
    links.style.cssText = 'display:flex;flex-direction:column;position:fixed;top:68px;left:0;right:0;background:var(--green);padding:0.5rem 0;z-index:999;';
    links.querySelectorAll('a').forEach(a => { a.style.lineHeight = '44px'; a.style.padding = '0 2rem'; });
    links.setAttribute('data-open', 'true');
  }
}

document.addEventListener('DOMContentLoaded', function () {
  renderNav();
  renderFooter();
});

// Clinic-specific icons and the Laser Glow Queen brand mark.
const clinicalIcon = (emoji) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#f3faf6"/><text x="32" y="44" text-anchor="middle" font-size="38">${emoji}</text></svg>`)}`;
const clinicalIcons = {
  laser: clinicalIcon('✨'), microneedling: clinicalIcon('💉'), facial: clinicalIcon('🧴'),
  hijama: clinicalIcon('🩺'), consultation: clinicalIcon('👩‍⚕️'), skin: clinicalIcon('🔬'),
  shield: clinicalIcon('🛡️'), support: clinicalIcon('💬')
};
const laserGlowQueenLogo = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d9ad67"/><stop offset="1" stop-color="#805633"/></linearGradient></defs><rect x="2" y="2" width="60" height="60" rx="19" fill="#fffaf3" stroke="url(#g)" stroke-width="3"/><path d="M32 12l3.5 11.5L47 20l-5.5 11L53 36l-12 3.5L45 51l-11-5.5L28 57l-3.5-12L13 49l5.5-11L7 33l12-3.5L15 18l11 5.5z" fill="url(#g)"/><circle cx="32" cy="33" r="7" fill="#fffaf3"/><circle cx="32" cy="33" r="3" fill="#805633"/></svg>`)}`;
const SITE_MEDIA = {
  siteVersion: 5,
  logoSvg: laserGlowQueenLogo,
  banners: [],
  categories: {
    all: clinicalIcons.consultation, laser: clinicalIcons.laser, hijama: clinicalIcons.hijama,
    facial: clinicalIcons.facial, skinglow: clinicalIcons.skin, scar: clinicalIcons.microneedling,
    consult: clinicalIcons.consultation
  },
  servicePhotos: {},
  serviceIcons: {
    1: clinicalIcons.laser, 2: clinicalIcons.facial, 3: clinicalIcons.laser,
    4: clinicalIcons.microneedling, 5: clinicalIcons.microneedling, 6: clinicalIcons.skin,
    7: clinicalIcons.laser, 8: clinicalIcons.skin, 9: clinicalIcons.laser,
    10: clinicalIcons.skin, 11: clinicalIcons.microneedling, 12: clinicalIcons.hijama,
    13: clinicalIcons.consultation
  },
  icons: {
    craft: clinicalIcons.consultation, laser: clinicalIcons.laser, custom: clinicalIcons.laser,
    finish: clinicalIcons.shield, hijama: clinicalIcons.hijama, support: clinicalIcons.support
  }
};

// Brand polish and responsive services/category motion.
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = `
    :root { --primary:#e83e8c; --primary-dark:#c2185b; --bg-light:#fdf2f6; --border:rgba(232,62,140,.25); }
    body { background:var(--bg-light); }
    .topbar, .btn-appt, .btn-wa, .cpill.active, .cpill:hover, #chat-launcher-btn, .chat-header, .admin-btn { background:linear-gradient(135deg,#e83e8c,#c2185b) !important; }
    .topbar a { color:#fff !important; }
    .btn-wa { border-color:transparent; }
    .sec-tag, .sc-img-wrap, .sc-price, .cf, .cmsg { background:#fce4ec; }
    .sc, .rc, .map-card, .clinic-grid, .appt-inn, .cf { border-color:rgba(232,62,140,.25); }
    .logo, .sc h3, .sc-price strong, .intro-highlights h3 { color:#9d174d; }
    .banner-copy { display:none !important; }
    .brand-name-secondary { display:none !important; }
    .logo-mark img { width:42px !important; height:42px !important; object-fit:contain; }
    .cats-row { display:flex !important; align-items:center; gap:10px; overflow-x:auto !important; white-space:nowrap; scroll-behavior:smooth; scroll-snap-type:x mandatory; -webkit-overflow-scrolling:touch; padding:12px 6px !important; }
    .cats-row::-webkit-scrollbar { display:none; }
    .cats-row button, .cats-row .cat-pill { flex-shrink:0; scroll-snap-align:start; animation:slideFromRight .6s cubic-bezier(.25,1,.5,1) both; }
    @keyframes slideFromRight { 0% { opacity:0; transform:translateX(80px); } 100% { opacity:1; transform:translateX(0); } }
    @media(max-width:768px) { .logo-mark img { width:34px !important; height:34px !important; } .mobile-order-button { font-size:clamp(10px,3vw,12px) !important; padding:7px clamp(6px,2vw,10px) !important; } }
    @media(prefers-reduced-motion:reduce) { .cats-row button, .cats-row .cat-pill { animation:none; } }
  `;
  document.head.appendChild(style);

  const services = ['লেজার ট্রিটমেন্ট','হিজামা থেরাপি','ফেসিয়াল কেয়ার','স্কিন গ্লো','স্কার ও দাগ অপসারণ','ডাক্তার পরামর্শ','কার্বন লেজার','হাইড্রাফেসিয়াল','লেজার হেয়ার রিমুভাল','ব্রণের স্কার কেয়ার'];
  const section = document.getElementById('sec-services');
  if (section && !document.getElementById('service-ticker')) {
    const ticker = document.createElement('div');
    ticker.id = 'service-ticker';
    ticker.setAttribute('aria-label','আমাদের সেবাসমূহ');
    ticker.innerHTML = `<div class="service-ticker-track"><div class="service-ticker-group">${services.map((name) => `<span class="service-ticker-item">✦ ${name}</span>`).join('')}</div><div class="service-ticker-group" aria-hidden="true">${services.map((name) => `<span class="service-ticker-item">✦ ${name}</span>`).join('')}</div></div>`;
    const tickerStyle = document.createElement('style');
    tickerStyle.textContent = `#service-ticker{overflow:hidden;margin:0 auto 30px;padding:13px 0;max-width:1200px;background:#fff;border:1px solid rgba(232,62,140,.25);border-radius:14px}#service-ticker .service-ticker-track{display:flex;width:max-content;animation:serviceMarquee 32s linear infinite}#service-ticker:hover .service-ticker-track{animation-play-state:paused}#service-ticker .service-ticker-group{display:flex;flex:0 0 auto;gap:12px;padding-right:12px}#service-ticker .service-ticker-item{padding:7px 17px;color:#9d174d;background:#fdf2f6;border:1px solid rgba(232,62,140,.25);border-radius:999px;font-weight:600;white-space:nowrap}@keyframes serviceMarquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}@media(prefers-reduced-motion:reduce){#service-ticker .service-ticker-track{animation:none}}`;
    document.head.appendChild(tickerStyle);
    section.insertBefore(ticker, section.firstChild);
  }

  window.setTimeout(() => {
    // Keep saved/custom content compatible while removing the former English sub-brand.
    if (typeof SITE_CONTENT !== 'undefined') SITE_CONTENT.brandName = '👑 লেজার গ্লো কুইন';
    try {
      const saved = JSON.parse(localStorage.getItem('SITE_CONTENT_CUSTOM') || 'null');
      if (saved && saved.brandName) { saved.brandName = '👑 লেজার গ্লো কুইন'; localStorage.setItem('SITE_CONTENT_CUSTOM', JSON.stringify(saved)); }
    } catch (_) { /* Ignore malformed optional custom content. */ }

    const brand = document.getElementById('brandNameText');
    if (brand) { brand.replaceChildren(); const name = document.createElement('span'); name.className = 'brand-name-primary'; name.textContent = '👑 লেজার গ্লো কুইন'; brand.append(name); }
    const footerBrand = document.getElementById('footBrandName');
    if (footerBrand) footerBrand.textContent = '👑 লেজার গ্লো কুইন';
    const logo = document.getElementById('brandLogoMark');
    if (logo) logo.innerHTML = `<img src="${laserGlowQueenLogo}" alt="লেজার গ্লো কুইন লোগো"/>`;

    document.querySelectorAll('.nav-right .btn-appt, .mobile-order-button').forEach((button) => {
      const icon = button.querySelector('i');
      button.replaceChildren();
      if (icon) button.append(icon);
      button.append(document.createTextNode(' অ্যাপয়েন্টমেন্ট'));
      button.setAttribute('href','#sec-appointment');
      button.setAttribute('aria-label','অ্যাপয়েন্টমেন্ট');
    });
    document.querySelectorAll('#categoryRow button').forEach((button,index) => { button.style.animationDelay = `${index * 90}ms`; });
  }, 0);
});

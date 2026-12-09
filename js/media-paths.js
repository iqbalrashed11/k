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

// Small, self-contained presentation updates; the existing site content and booking flow remain intact.
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = `
    .banner-copy { display: none !important; }
    .btn-appt { font-size: clamp(12px, 1vw, 15px); white-space: nowrap; }
    .logo-mark img { width: 42px !important; height: 42px !important; object-fit: contain; }
    #sec-services { overflow: hidden; }
    #service-ticker { overflow: hidden; margin: 0 auto 30px; padding: 13px 0; max-width: 1200px; background: #fff; border: 1px solid #e8dccb; border-radius: 14px; }
    #service-ticker .service-ticker-track { display: flex; width: max-content; animation: laser-services-marquee 32s linear infinite; }
    #service-ticker:hover .service-ticker-track, #service-ticker:focus-within .service-ticker-track { animation-play-state: paused; }
    #service-ticker .service-ticker-group { display: flex; align-items: center; flex: 0 0 auto; gap: 12px; padding-right: 12px; }
    #service-ticker .service-ticker-item { display: inline-flex; align-items: center; gap: 9px; padding: 7px 17px; color: #57391f; background: #fffaf3; border: 1px solid #e8dccb; border-radius: 999px; font-weight: 600; white-space: nowrap; }
    #service-ticker .service-ticker-item span { color: #b2874e; }
    @keyframes laser-services-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
    @media (max-width: 768px) {
      .logo-mark img { width: 34px !important; height: 34px !important; }
      .mobile-order-button { font-size: clamp(10px, 3vw, 12px) !important; padding: 7px clamp(6px, 2vw, 10px) !important; }
      #service-ticker { margin-bottom: 22px; }
    }
    @media (prefers-reduced-motion: reduce) { #service-ticker .service-ticker-track { animation: none; } }
  `;
  document.head.appendChild(style);

  const setAppointmentLabel = (selector) => {
    const link = document.querySelector(selector);
    if (!link) return;
    const icon = link.querySelector('i');
    link.replaceChildren();
    if (icon) link.append(icon);
    link.append(document.createTextNode(' অ্যাপয়েন্টমেন্ট'));
    link.setAttribute('aria-label', 'অ্যাপয়েন্টমেন্ট');
  };
  setAppointmentLabel('.nav-right .btn-appt');
  setAppointmentLabel('.mobile-order-button');

  // This form date is not needed; keep the other booking fields unchanged.
  document.querySelector('#custDate')?.remove();
  document.querySelector('#custMsg')?.removeAttribute('required');

  const services = [
    'লেজার ট্রিটমেন্ট', 'হিজামা থেরাপি', 'ফেসিয়াল কেয়ার', 'স্কিন গ্লো',
    'স্কার ও দাগ অপসারণ', 'ডাক্তার পরামর্শ', 'কার্বন লেজার', 'হাইড্রাফেসিয়াল',
    'লেজার হেয়ার রিমুভাল', 'ব্রণের স্কার কেয়ার'
  ];
  const section = document.getElementById('sec-services');
  if (section && !document.getElementById('service-ticker')) {
    const ticker = document.createElement('div');
    ticker.id = 'service-ticker';
    ticker.setAttribute('aria-label', 'আমাদের সেবাসমূহ');
    ticker.innerHTML = `<div class="service-ticker-track"><div class="service-ticker-group">${services.map((name) => `<span class="service-ticker-item"><span aria-hidden="true">✦</span>${name}</span>`).join('')}</div><div class="service-ticker-group" aria-hidden="true">${services.map((name) => `<span class="service-ticker-item"><span aria-hidden="true">✦</span>${name}</span>`).join('')}</div></div>`;
    section.insertBefore(ticker, section.firstChild);
  }

  // Apply the new mark after the site's existing content initializer has rendered its saved settings.
  window.setTimeout(() => {
    const mark = document.getElementById('brandLogoMark');
    if (mark) mark.innerHTML = `<img src="${laserGlowQueenLogo}" alt="লেজার গ্লো কুইন স্কিন কেয়ার লোগো"/>`;
  }, 0);
});

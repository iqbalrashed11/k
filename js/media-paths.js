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

// Keep the banner carousel available to the admin editor, but collapse its empty public layout.
document.addEventListener('DOMContentLoaded', () => {
  const style = document.createElement('style');
  style.textContent = `
    #sec-banner { display:none !important; height:0 !important; min-height:0 !important; margin:0 !important; padding:0 !important; overflow:hidden !important; }
    #main-sections-wrapper { margin-top:0 !important; padding-top:0 !important; }
    #sec-cats { min-height:0 !important; margin-top:0 !important; padding-top:0 !important; }
    .ticker-wrap, .animated-services-strip, .cats-marquee, #service-ticker {
      box-sizing:border-box; width:100% !important; max-width:100%; font-size:clamp(11px,2.5vw,15px) !important;
      padding:clamp(6px,1.8vw,12px) 0 !important; white-space:nowrap !important; overflow:hidden !important;
    }
    .ticker-item, .marquee-item, #service-ticker .service-ticker-item {
      font-size:inherit !important; padding:0 clamp(8px,2vw,18px) !important;
    }
    .logo-mark svg { width:26px; height:26px; vertical-align:middle; margin-right:6px; }
  `;
  document.head.appendChild(style);

  const laserBeamLogo = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="vertical-align:middle;margin-right:6px"><path d="M4.5 19.5L13.5 10.5L15.5 12.5L6.5 21.5L4.5 19.5Z" fill="#e83e8c"/><path d="M12.5 9.5L14.5 7.5L16.5 9.5L14.5 11.5L12.5 9.5Z" fill="#ff758c"/><line x1="16" y1="8" x2="21" y2="3" stroke="#e83e8c" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="2 3"/><path d="M19 2L19.8 3.8L21.6 4.6L19.8 5.4L19 7.2L18.2 5.4L16.4 4.6L18.2 3.8L19 2Z" fill="#e83e8c"/></svg>`;
  window.setTimeout(() => {
    const logo = document.getElementById('brandLogoMark');
    if (logo) logo.innerHTML = laserBeamLogo;
  }, 0);
});

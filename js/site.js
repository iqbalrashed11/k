// =========================================================================
// Furniture showroom frontend rendering.
// =========================================================================

let currentBannerIndex = 0;
let bannerTimer = null;
let revealObserver = null;

document.addEventListener('DOMContentLoaded', () => {
  applySectionOrderAndVisibility();
  initContent();
  renderCategories();
  renderServices('all');
  renderBanners();
  initPixel();
  initScrollReveals();
});

function getActiveContent() {
  const saved = localStorage.getItem('hundred_site_content');
  if (!saved) return SITE_CONTENT;
  const content = JSON.parse(saved);
  return content.siteVersion === SITE_CONTENT.siteVersion ? content : SITE_CONTENT;
}

function getActiveMedia() {
  const saved = localStorage.getItem('hundred_site_media');
  if (!saved) return SITE_MEDIA;
  const media = JSON.parse(saved);
  return media.siteVersion === SITE_MEDIA.siteVersion ? media : SITE_MEDIA;
}

function applySectionOrderAndVisibility() {
  const wrapper = document.getElementById('main-sections-wrapper');
  const savedOrder = JSON.parse(localStorage.getItem('hundred_section_order') || 'null');
  const savedVis = JSON.parse(localStorage.getItem('hundred_section_vis') || '{}');

  if (savedOrder && wrapper) {
    savedOrder.forEach(secId => {
      const el = document.getElementById(secId);
      if (el) wrapper.appendChild(el);
    });
  }

  Object.keys(savedVis).forEach(secId => {
    const el = document.getElementById(secId);
    if (el) {
      if (savedVis[secId] === false) el.classList.add('hidden');
      else el.classList.remove('hidden');
    }
  });
}

function initContent() {
  const c = getActiveContent();
  const m = getActiveMedia();

  // Topbar
  document.getElementById('topbarText').innerText = c.topbar.text;
  document.getElementById('topbarBtn').innerText = c.topbar.btnText;

  // Navbar Brand
  document.getElementById('brandLogoMark').innerHTML = `<img src="${m.logoSvg}" alt="" aria-hidden="true"/>`;
  const brandName = document.getElementById('brandNameText');
  const brandParts = c.brandName.split(' & ');
  brandName.replaceChildren();
  const brandPrimary = document.createElement('span');
  brandPrimary.className = 'brand-name-primary';
  brandPrimary.textContent = brandParts[0];
  brandName.appendChild(brandPrimary);
  if (brandParts.length > 1) {
    const brandSecondary = document.createElement('span');
    brandSecondary.className = 'brand-name-secondary';
    brandSecondary.textContent = `& ${brandParts.slice(1).join(' & ')}`;
    brandName.appendChild(brandSecondary);
  }
  const footBrand = document.getElementById('footBrandName');
  footBrand.replaceChildren();
  const footerLogo = document.createElement('img');
  footerLogo.className = 'footer-logo-mark';
  footerLogo.src = m.logoSvg;
  footerLogo.alt = '';
  footerLogo.setAttribute('aria-hidden', 'true');
  footBrand.append(footerLogo, document.createTextNode(` ${c.brandName}`));

  // ডাইনামিক হেডার মেনু রেন্ডার
  const navBox = document.getElementById('mainNavLinks');
  if (navBox && c.navMenu) {
    navBox.innerHTML = c.navMenu.map((n, i) => `
      <li><a href="#${n.id}" class="${i===0?'active':''}">${n.name}</a></li>
    `).join('') + `<li><a href="javascript:void(0)" onclick="openVisitorBookingsModal()" style="color:var(--primary);font-weight:700;"><i class="fas fa-clipboard-list"></i> আমার অর্ডার</a></li>`;
    navBox.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', closeMobileMenu));
  }

  // Nav Contact
  document.getElementById('navPhone').innerHTML = `<i class="fas fa-phone"></i> ${c.contact.phone}`;
  document.getElementById('navPhone').href = `tel:+88${c.contact.phone}`;
  document.getElementById('navWa').href = `https://wa.me/${c.contact.whatsapp}`;
  document.getElementById('mobileWa').href = `https://wa.me/${c.contact.whatsapp}`;
  const directionsLink = document.querySelector('.map-actions a');
  if (directionsLink) directionsLink.href = `https://maps.google.com/?q=${encodeURIComponent(c.contact.address)}`;

  // About & Video
  document.getElementById('aboutTag').innerText = c.about.tag;
  document.getElementById('aboutTitle').innerText = c.about.title;
  document.getElementById('aboutDesc').innerText = c.about.desc;
  document.getElementById('aboutFeatures').innerHTML = c.about.features.map(f => `
    <div class="cf"><img class="feature-icon" src="${m.icons[f.icon] || m.icons.craft}" alt="" aria-hidden="true"/><div><h4>${f.title}</h4><p>${f.desc}</p></div></div>
  `).join('');

  // Reviews
  document.getElementById('reviewsGrid').innerHTML = c.reviews.map(r => `
    <div class="rc"><p>"${r.text}"</p><strong>— ${r.name}, ${r.location}</strong></div>
  `).join('');

  // Contact info
  document.getElementById('infoPhone').innerText = c.contact.phone;
  document.getElementById('infoWa').innerText = c.contact.whatsapp.slice(-11);
  document.getElementById('infoPhone').closest('a').href = `tel:+88${c.contact.phone}`;
  document.getElementById('infoWa').closest('a').href = `https://wa.me/${c.contact.whatsapp}`;
  document.getElementById('infoAddress').innerText = c.contact.address;
  document.getElementById('mapAddressText').innerText = `📍 ${c.contact.address}`;
  document.getElementById('footPhone').innerText = c.contact.phone;
  document.getElementById('footPhone').href = `tel:+88${c.contact.phone}`;
  document.getElementById('footAddress').innerText = `ঠিকানা: ${c.contact.address}`;

  // Populate Dropdown
  const sel = document.getElementById('custService');
  sel.innerHTML = '<option value="">-- ফার্নিচার বেছে নিন --</option>' + c.services.map(s => `<option value="${s.name}">${s.name}</option>`).join('');
}

// মাল্টি-ব্যানার রেন্ডার
function renderBanners() {
  const m = getActiveMedia();
  const track = document.getElementById('bannerSliderTrack');
  const dotsBox = document.getElementById('bannerDots');
  if (!track || !m.banners || m.banners.length === 0) return;

  track.innerHTML = m.banners.map((b, i) => `
    <div class="banner-slide">
      ${b.image ? `<img src="${b.image}" alt="ফার্নিচার ব্যানার ${i + 1}" onerror="this.style.display='none'"/>` : ''}
    </div>
  `).join('');

  dotsBox.innerHTML = m.banners.map((_, i) => `
    <span class="bdot ${i === 0 ? 'active' : ''}" onclick="goToBannerSlide(${i})"></span>
  `).join('');

  clearInterval(bannerTimer);
  if (m.banners.length > 1) {
    bannerTimer = setInterval(() => slideBannerManual(1), 3500);
  }
}

function slideBannerManual(dir) {
  const m = getActiveMedia();
  if (!m.banners || m.banners.length <= 1) return;
  currentBannerIndex = (currentBannerIndex + dir + m.banners.length) % m.banners.length;
  updateBannerTrack();
}

function goToBannerSlide(idx) {
  currentBannerIndex = idx;
  updateBannerTrack();
}

function updateBannerTrack() {
  const track = document.getElementById('bannerSliderTrack');
  if (track) track.style.transform = `translateX(-${currentBannerIndex * 100}%)`;
  document.querySelectorAll('.bdot').forEach((d, i) => {
    d.classList.toggle('active', i === currentBannerIndex);
  });
}

// Furniture categories and products
function renderCategories() {
  const c = getActiveContent();
  const m = getActiveMedia();
  const box = document.getElementById('categoryRow');
  const allCategory = c.categories.find(cat => cat.id === 'all') || c.categories[0];
  const marqueeCategories = c.categories.filter(cat => cat !== allCategory);
  const renderButton = (cat, isClone = false) => `
    <button type="button" class="cpill ${cat.id === allCategory.id ? 'active' : ''} ${!isClone && cat.id === allCategory.id ? 'cats-all-button' : ''}" data-category="${cat.id}"
      aria-pressed="${cat.id === allCategory.id}" ${isClone ? 'tabindex="-1"' : ''}
      onclick="filterServices('${cat.id}', this)">
      <img src="${(m.categories && m.categories[cat.id]) || ''}" alt="" aria-hidden="true"
        onerror="this.style.display='none'"/> ${cat.name}
    </button>
  `;
  const renderGroup = isClone => marqueeCategories.map(cat => renderButton(cat, isClone)).join('');

  box.innerHTML = `
    ${renderButton(allCategory)}
    <div class="cats-marquee">
      <div class="cats-marquee-track">
        <div class="cats-marquee-group">${renderGroup(false)}</div>
        <div class="cats-marquee-group" aria-hidden="true">${renderGroup(true)}</div>
      </div>
    </div>
  `;
}

function renderServices(catId) {
  const c = getActiveContent();
  const m = getActiveMedia();
  const box = document.getElementById('sg');
  const items = catId === 'all' ? c.services : c.services.filter(s => s.cat === catId);

  box.innerHTML = items.length ? items.map(s => {
    const photo = m.servicePhotos[s.id] || '';
    const icon = m.serviceIcons[s.id] || m.icons.craft;
    return `
      <div class="sc">
        <div class="sc-img-wrap">
          ${photo ? `<img src="${photo}" alt="${s.name}" onerror="this.remove();"/>` : `<img class="product-icon" src="${icon}" alt="" aria-hidden="true"/>`}
        </div>
        <div class="sc-body">
          <div>
            <h3>${s.name}</h3>
            <p class="sc-desc">${s.desc}</p>
          </div>
          <div>
            <div class="sc-price"><span>দাম</span><strong>${s.price || 'আলোচনা সাপেক্ষে'}</strong></div>
            <button class="btn-appt" style="width:100%;justify-content:center" onclick="quickBook('${s.name}')">
              অর্ডার করুন
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('') : '<p class="services-empty">এই বিভাগে এখন কোনো ফার্নিচার নেই।</p>';
  initScrollReveals(box);
}

function initScrollReveals(root = document) {
  const elements = root.querySelectorAll('.sortable-section, .sc');
  const reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    elements.forEach(element => element.classList.add('reveal-visible'));
    return;
  }

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }

  elements.forEach(element => {
    if (element.classList.contains('reveal-ready')) return;
    element.classList.add('reveal-ready');
    const bounds = element.getBoundingClientRect();
    if (bounds.top <= window.innerHeight && bounds.bottom >= 0) {
      element.classList.add('reveal-visible');
    } else {
      revealObserver.observe(element);
    }
  });
}

function filterServices(catId, el) {
  document.querySelectorAll('.cpill').forEach(button => {
    const isActive = button.dataset.category === catId;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
  renderServices(catId);
}

function quickBook(name) {
  document.getElementById('custService').value = name;
  document.getElementById('sec-appointment').scrollIntoView({ behavior: 'smooth' });
}

function toggleMobileMenu() {
  const nav = document.getElementById('sec-navbar');
  const button = document.getElementById('mobileMenuButton');
  const isOpen = nav.classList.toggle('mobile-menu-open');
  button.setAttribute('aria-expanded', String(isOpen));
  button.setAttribute('aria-label', isOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন');
  button.querySelector('span').textContent = isOpen ? '×' : '☰';
}

function closeMobileMenu() {
  const nav = document.getElementById('sec-navbar');
  const button = document.getElementById('mobileMenuButton');
  nav.classList.remove('mobile-menu-open');
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-label', 'মেনু খুলুন');
  button.querySelector('span').textContent = '☰';
}

// ডুয়েল সাবমিশন: GOOGLE SHEETS + WHATSAPP
async function handleAppointmentSubmit(e) {
  e.preventDefault();
  const c = getActiveContent();
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const service = document.getElementById('custService').value;
  const address = document.getElementById('custAddress').value.trim();
  const msg = document.getElementById('custMsg').value.trim();
  const time = new Date().toLocaleString('bn-BD');

  const booking = { name, phone, service, address, msg, time };

  let myBookings = JSON.parse(localStorage.getItem('hundred_my_bookings') || '[]');
  myBookings.unshift(booking);
  localStorage.setItem('hundred_my_bookings', JSON.stringify(myBookings));

  let allBookings = JSON.parse(localStorage.getItem('hundred_all_bookings') || '[]');
  allBookings.unshift(booking);
  localStorage.setItem('hundred_all_bookings', JSON.stringify(allBookings));

  if (c.admin.googleSheetWebAppUrl) {
    fetch(c.admin.googleSheetWebAppUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(booking)
    }).catch(error => console.error('Order sheet submission failed:', error));
  }

  const waText = `নতুন ফার্নিচার অর্ডার:\nনাম: ${name}\nফোন: ${phone}\nঠিকানা: ${address}\nফার্নিচার: ${service}\nমাপ ও ফিনিশিংয়ের বিবরণ: ${msg}`;
  const waUrl = `https://wa.me/${c.contact.whatsapp}?text=${encodeURIComponent(waText)}`;
  
  document.getElementById('bookingStatus').innerText = "✅ অর্ডারের তথ্য WhatsApp-এ পাঠানো হচ্ছে...";
  const orderWindow = window.open(waUrl, '_blank');
  if (orderWindow) orderWindow.opener = null;
  else window.location.href = waUrl;
}

function initPixel() {
  const c = getActiveContent();
  if (c.admin.pixelCode) {
    document.getElementById('pixel-container').innerHTML = c.admin.pixelCode;
  }
}

function openVisitorBookingsModal() {
  const list = JSON.parse(localStorage.getItem('hundred_my_bookings') || '[]');
  alert(`📋 আপনার অর্ডার তালিকা:\n\n${list.length ? list.map((b,i)=>`${i+1}. ${b.service} (${b.time})`).join('\n') : 'কোনো অর্ডার জমা নেই।'}`);
}
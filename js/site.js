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
  const saved = localStorage.getItem('SITE_CONTENT_CUSTOM') || localStorage.getItem('hundred_site_content');
  if (!saved) return SITE_CONTENT;
  try {
    const content = JSON.parse(saved);
    return content.siteVersion === SITE_CONTENT.siteVersion ? content : Object.assign({}, SITE_CONTENT, content);
  } catch (_) { return SITE_CONTENT; }
}

function getActiveMedia() {
  const saved = localStorage.getItem('hundred_site_media');
  if (!saved) return typeof SITE_MEDIA !== 'undefined' ? SITE_MEDIA : { banners: [], servicePhotos: {}, serviceIcons: {}, icons: {}, categories: {} };
  try { const media = JSON.parse(saved); return typeof SITE_MEDIA === 'undefined' || media.siteVersion === SITE_MEDIA.siteVersion ? media : typeof SITE_MEDIA !== 'undefined' ? SITE_MEDIA : media; } catch (_) { return typeof SITE_MEDIA !== 'undefined' ? SITE_MEDIA : {}; }
}

function applySectionOrderAndVisibility() {
  const wrapper = document.getElementById('main-sections-wrapper');
  const savedOrder = JSON.parse(localStorage.getItem('hundred_section_order') || 'null');
  const savedVis = JSON.parse(localStorage.getItem('hundred_section_vis') || '{}');
  if (savedOrder && wrapper) savedOrder.forEach(id => { const el = document.getElementById(id); if (el) wrapper.appendChild(el); });
  Object.keys(savedVis).forEach(id => { const el = document.getElementById(id); if (el) el.classList.toggle('hidden', savedVis[id] === false); });
}

function initContent() {
  const c = getActiveContent();
  const m = getActiveMedia();
  const setText = (id, text) => { const el = document.getElementById(id); if (el) el.innerText = text; };
  setText('topbarText', c.topbar.text); setText('topbarBtn', c.topbar.btnText);
  const brandName = document.getElementById('brandNameText');
  if (brandName) {
    brandName.replaceChildren();
    c.brandName.split('|').forEach((part, i) => { const span = document.createElement('span'); span.className = i === 0 ? 'brand-name-primary' : 'brand-name-secondary'; span.textContent = i === 0 ? part.trim() : `| ${part.trim()}`; brandName.appendChild(span); });
  }
  const logo = document.getElementById('brandLogoMark'); if (logo && m.logoSvg) logo.innerHTML = `<img src="${m.logoSvg}" alt="" aria-hidden="true"/>`;
  setText('footBrandName', c.brandName);
  const navBox = document.getElementById('mainNavLinks');
  if (navBox && c.navMenu) navBox.innerHTML = c.navMenu.map((n,i) => `<li><a href="#${n.id}" class="${i===0?'active':''}">${n.name}</a></li>`).join('') + '<li><a href="javascript:void(0)" onclick="openVisitorBookingsModal()"><i class="fas fa-clipboard-list"></i> আমার অ্যাপয়েন্টমেন্ট</a></li>';
  const navPhone = document.getElementById('navPhone'); if (navPhone) { navPhone.innerHTML = `<i class="fas fa-phone"></i> ${c.contact.phone}`; navPhone.href = `tel:+88${c.contact.phone}`; }
  ['navWa','mobileWa','chatWaLink','chatMsLink'].forEach(id => { const el = document.getElementById(id); if (el) el.href = `https://wa.me/${c.contact.whatsapp}`; });
  setText('aboutTag', c.about.tag); setText('aboutTitle', c.about.title); setText('aboutDesc', c.about.desc);
  const features = document.getElementById('aboutFeatures'); if (features) features.innerHTML = c.about.features.map(f => `<div class="cf"><div><h4>${f.title}</h4><p>${f.desc}</p></div></div>`).join('');
  const reviews = document.getElementById('reviewsGrid'); if (reviews) reviews.innerHTML = c.reviews.map(r => `<div class="rc"><p>"${r.text}"</p><strong>— ${r.name}, ${r.location}</strong><div>${r.rating || '★★★★★'}</div></div>`).join('');
  setText('infoPhone', c.contact.phone); setText('infoWa', c.contact.whatsapp); setText('infoAddress', c.contact.address);
  setText('mapAddressText', `📍 ${c.contact.address} — ${c.contact.chamberTime}`); setText('footPhone', c.contact.phone); setText('footAddress', `ঠিকানা: ${c.contact.address} | ${c.contact.chamberTime}`);
  const infoPhone = document.querySelector('#infoPhone')?.closest('a'); if (infoPhone) infoPhone.href = `tel:+88${c.contact.phone}`;
  const footPhone = document.getElementById('footPhone'); if (footPhone) footPhone.href = `tel:+88${c.contact.phone}`;
  const sel = document.getElementById('custService'); if (sel) sel.innerHTML = '<option value="">-- চিকিৎসা সেবা বেছে নিন --</option>' + c.services.map(s => `<option value="${s.name}">${s.name}</option>`).join('');
}

function renderBanners() {
  const m = getActiveMedia(); const track = document.getElementById('bannerSliderTrack'); const dots = document.getElementById('bannerDots');
  if (!track) return;
  const banners = m.banners?.length ? m.banners : [];
  track.innerHTML = banners.map((b,i) => `<div class="banner-slide">${b.image ? `<img src="${b.image}" alt="ক্লিনিক ব্যানার ${i+1}" onerror="this.style.display='none'"/>` : ''}</div>`).join('');
  if (dots) dots.innerHTML = banners.map((_,i) => `<span class="bdot ${i===0?'active':''}" onclick="goToBannerSlide(${i})"></span>`).join('');
  clearInterval(bannerTimer); if (banners.length > 1) bannerTimer = setInterval(() => slideBannerManual(1), 3500);
}
function slideBannerManual(dir) { const m = getActiveMedia(); if (!m.banners?.length) return; currentBannerIndex = (currentBannerIndex + dir + m.banners.length) % m.banners.length; updateBannerTrack(); }
function goToBannerSlide(i) { currentBannerIndex = i; updateBannerTrack(); }
function updateBannerTrack() { const track = document.getElementById('bannerSliderTrack'); if (track) track.style.transform = `translateX(-${currentBannerIndex*100}%)`; document.querySelectorAll('.bdot').forEach((d,i) => d.classList.toggle('active', i===currentBannerIndex)); }

function renderCategories() {
  const c = getActiveContent(); const box = document.getElementById('categoryRow'); if (!box) return;
  box.innerHTML = c.categories.map(cat => `<button type="button" class="cpill ${cat.id==='all'?'active':''}" data-category="${cat.id}" aria-pressed="${cat.id==='all'}" onclick="filterServices('${cat.id}',this)">${cat.name}</button>`).join('');
}
function renderServices(catId) {
  const c = getActiveContent(); const m = getActiveMedia(); const box = document.getElementById('sg'); if (!box) return;
  const items = (catId==='all' ? c.services : c.services.filter(s => s.cat===catId)).filter(s => s.hidden !== true);
  box.innerHTML = items.length ? items.map(s => { const photo = m.servicePhotos?.[s.id] || ''; return `<div class="sc"><div class="sc-img-wrap">${photo ? `<img src="${photo}" alt="${s.name}" onerror="this.remove();"/>` : `<i class="fas fa-spa product-icon" aria-hidden="true"></i>`}</div><div class="sc-body"><div><h3>${s.name}</h3><p class="sc-desc">${s.desc}</p></div><div><div class="sc-price"><span>মূল্য</span><strong>${s.price || 'আলোচনা সাপেক্ষে'}</strong></div><button class="btn-appt" style="width:100%;justify-content:center" onclick="quickBook('${String(s.name).replace(/'/g,"&#39;")}')">অ্যাপয়েন্টমেন্ট নিন</button></div></div></div>`; }).join('') : '<p class="services-empty">এই বিভাগে এখন কোনো সেবা নেই।</p>';
  initScrollReveals(box);
}
function filterServices(catId) { document.querySelectorAll('.cpill').forEach(b => { const active=b.dataset.category===catId; b.classList.toggle('active',active); b.setAttribute('aria-pressed',String(active)); }); renderServices(catId); }
function quickBook(name) { const sel=document.getElementById('custService'); if(sel) sel.value=name; document.getElementById('sec-appointment')?.scrollIntoView({behavior:'smooth'}); }

function initScrollReveals(root=document) { const els=root.querySelectorAll('.sortable-section,.sc'); if(!('IntersectionObserver' in window)) return els.forEach(e=>e.classList.add('reveal-visible')); if(!revealObserver) revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal-visible');revealObserver.unobserve(e.target)}}),{threshold:.12}); els.forEach(e=>{e.classList.add('reveal-ready');const r=e.getBoundingClientRect();r.top<=innerHeight&&r.bottom>=0?e.classList.add('reveal-visible'):revealObserver.observe(e)}); }

async function handleAppointmentSubmit(e) {
  e.preventDefault(); const c=getActiveContent();
  const name=document.getElementById('custName').value.trim(), phone=document.getElementById('custPhone').value.trim(), service=document.getElementById('custService').value, date=document.getElementById('custAddress').value.trim(), msg=document.getElementById('custMsg').value.trim(), time=new Date().toLocaleString('bn-BD');
  const booking={name,phone,service,date,msg,time};
  const my=JSON.parse(localStorage.getItem('hundred_my_bookings')||'[]'); my.unshift(booking); localStorage.setItem('hundred_my_bookings',JSON.stringify(my));
  const all=JSON.parse(localStorage.getItem('hundred_all_bookings')||'[]'); all.unshift(booking); localStorage.setItem('hundred_all_bookings',JSON.stringify(all));
  if(c.admin.googleSheetWebAppUrl) fetch(c.admin.googleSheetWebAppUrl,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/json'},body:JSON.stringify(booking)}).catch(err=>console.error('Sheet sync failed:',err));
  const waText=`নতুন অ্যাপয়েন্টমেন্টের অনুরোধ:\nরোগীর নাম: ${name}\nমোবাইল নম্বর: ${phone}\nট্রিটমেন্ট/সেবা: ${service}\nপছন্দের তারিখ ও সময়: ${date}\nসমস্যা/লক্ষণ: ${msg || 'উল্লেখ নেই'}`;
  const waUrl=`https://wa.me/${c.contact.whatsapp}?text=${encodeURIComponent(waText)}`;
  const status=document.getElementById('bookingStatus'); if(status) status.innerText='✅ অ্যাপয়েন্টমেন্টের তথ্য WhatsApp-এ পাঠানো হচ্ছে...';
  const win=window.open(waUrl,'_blank'); if(!win) window.location.href=waUrl; else win.opener=null;
}
function initPixel(){const c=getActiveContent();const box=document.getElementById('pixel-container');if(box&&c.admin.pixelCode)box.innerHTML=c.admin.pixelCode}
function openVisitorBookingsModal(){const list=JSON.parse(localStorage.getItem('hundred_my_bookings')||'[]');alert(list.length?'📋 আপনার অ্যাপয়েন্টমেন্ট:\n\n'+list.map((b,i)=>`${i+1}. ${b.service} — ${b.date} (${b.time})`).join('\n'):'কোনো অ্যাপয়েন্টমেন্ট সংরক্ষিত নেই।')}
function toggleMobileMenu(){const nav=document.getElementById('sec-navbar'),btn=document.getElementById('mobileMenuButton');const open=nav?.classList.toggle('mobile-menu-open');if(btn){btn.setAttribute('aria-expanded',String(open));btn.querySelector('span').textContent=open?'×':'☰'}}
function closeMobileMenu(){const nav=document.getElementById('sec-navbar'),btn=document.getElementById('mobileMenuButton');nav?.classList.remove('mobile-menu-open');if(btn){btn.setAttribute('aria-expanded','false');btn.querySelector('span').textContent='☰'}}

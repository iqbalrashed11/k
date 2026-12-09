let currentBannerIndex = 0;
let bannerTimer = null;
let revealObserver = null;

document.addEventListener('DOMContentLoaded', () => {
  applySectionOrderAndVisibility(); initContent(); renderCategories(); renderServices('all'); renderBanners(); initPixel(); initScrollReveals();
});

function getActiveContent() {
  const saved = localStorage.getItem('SITE_CONTENT_CUSTOM');
  if (!saved) return SITE_CONTENT;
  try { const content = JSON.parse(saved); return Object.assign({}, SITE_CONTENT, content, { services: content.services || SITE_CONTENT.services, categories: content.categories || SITE_CONTENT.categories }); } catch (_) { return SITE_CONTENT; }
}
function getActiveMedia() {
  const saved = localStorage.getItem('hundred_site_media');
  if (!saved) return typeof SITE_MEDIA !== 'undefined' ? SITE_MEDIA : {banners:[],servicePhotos:{},serviceIcons:{},icons:{},categories:{}};
  try { return JSON.parse(saved); } catch (_) { return typeof SITE_MEDIA !== 'undefined' ? SITE_MEDIA : {banners:[],servicePhotos:{},serviceIcons:{},icons:{},categories:{}}; }
}
function applySectionOrderAndVisibility(){const w=document.getElementById('main-sections-wrapper'),order=JSON.parse(localStorage.getItem('hundred_section_order')||'null'),vis=JSON.parse(localStorage.getItem('hundred_section_vis')||'{}');if(order&&w)order.forEach(id=>{const el=document.getElementById(id);if(el)w.appendChild(el)});Object.keys(vis).forEach(id=>{const el=document.getElementById(id);if(el)el.classList.toggle('hidden',vis[id]===false)})}

function initContent(){
  const c=getActiveContent(),m=getActiveMedia(),setText=(id,text)=>{const el=document.getElementById(id);if(el)el.innerText=text};
  setText('topbarText',c.topbar.text);setText('topbarBtn',c.topbar.btnText);
  const brand=document.getElementById('brandNameText');if(brand){brand.replaceChildren();c.brandName.split('|').forEach((part,i)=>{const s=document.createElement('span');s.className=i?'brand-name-secondary':'brand-name-primary';s.textContent=part.trim();brand.appendChild(s)})}
  const logo=document.getElementById('brandLogoMark');if(logo&&m.logoSvg)logo.innerHTML=`<img src="${m.logoSvg}" alt="" aria-hidden="true"/>`;setText('footBrandName',c.brandName);
  const nav=document.getElementById('mainNavLinks');if(nav&&c.navMenu)nav.innerHTML=c.navMenu.map((n,i)=>`<li><a href="#${n.id}" class="${i?'':'active'}">${n.name}</a></li>`).join('');
  const phone=document.getElementById('navPhone');if(phone){phone.innerHTML=`<i class="fas fa-phone"></i> ${c.contact.phone}`;phone.href=`tel:+88${c.contact.phone}`}
  ['navWa','mobileWa','chatWaLink','chatMsLink'].forEach(id=>{const el=document.getElementById(id);if(el)el.href=`https://wa.me/${c.contact.whatsapp}`});
  setText('aboutTag',c.about.tag);setText('aboutTitle',c.about.title);setText('aboutDesc',c.about.desc);
  const features=document.getElementById('aboutFeatures');if(features)features.innerHTML=c.about.features.map(f=>`<div class="cf"><div><h4>${f.title}</h4><p>${f.desc}</p></div></div>`).join('');
  const reviews=document.getElementById('reviewsGrid');if(reviews)reviews.innerHTML=c.reviews.map(r=>`<div class="rc"><p>"${r.text}"</p><strong>— ${r.name}, ${r.location}</strong><div>${r.stars||'★★★★★'}</div></div>`).join('');
  setText('infoPhone',c.contact.phone);setText('infoWa',c.contact.whatsapp);setText('infoAddress',c.contact.address);
  setText('mapAddressText',`📍 ${c.contact.address} — ${c.contact.chamberTime}`);setText('footPhone',c.contact.phone);setText('footAddress',`ঠিকানা: ${c.contact.address} | ${c.contact.chamberTime}`);
  document.querySelector('#infoPhone')?.closest('a')&&(document.querySelector('#infoPhone').closest('a').href=`tel:+88${c.contact.phone}`);
  const foot=document.getElementById('footPhone');if(foot)foot.href=`tel:+88${c.contact.phone}`;
  const sel=document.getElementById('custService');if(sel)sel.innerHTML='<option value="">-- চিকিৎসা সেবা বেছে নিন --</option>'+c.services.filter(s=>s.hidden!==true).map(s=>`<option value="${s.name}">${s.name}${s.price?' — '+s.price:''}</option>`).join('');
}

function renderBanners(){const m=getActiveMedia(),track=document.getElementById('bannerSliderTrack'),dots=document.getElementById('bannerDots');if(!track)return;const banners=m.banners?.length?m.banners:[];track.innerHTML=banners.map((b,i)=>`<div class="banner-slide">${b.image?`<img src="${b.image}" alt="ক্লিনিক ব্যানার ${i+1}" onerror="this.style.display='none'"/>`:''}<div class="banner-overlay"></div></div>`).join('');if(dots)dots.innerHTML=banners.map((_,i)=>`<span class="bdot ${i?'':'active'}" onclick="goToBannerSlide(${i})"></span>`).join('');clearInterval(bannerTimer);if(banners.length>1)bannerTimer=setInterval(()=>slideBannerManual(1),3500)}
function slideBannerManual(dir){const m=getActiveMedia();if(!m.banners?.length)return;currentBannerIndex=(currentBannerIndex+dir+m.banners.length)%m.banners.length;updateBannerTrack()}
function goToBannerSlide(i){currentBannerIndex=i;updateBannerTrack()}
function updateBannerTrack(){const track=document.getElementById('bannerSliderTrack');if(track)track.style.transform=`translateX(-${currentBannerIndex*100}%)`;document.querySelectorAll('.bdot').forEach((d,i)=>d.classList.toggle('active',i===currentBannerIndex))}

function renderCategories(){const c=getActiveContent(),box=document.getElementById('categoryRow');if(!box)return;box.innerHTML=c.categories.map(cat=>`<button type="button" class="cpill ${cat.id==='all'?'active':''}" data-category="${cat.id}" aria-pressed="${cat.id==='all'}" onclick="filterServices('${cat.id}')">${cat.name}</button>`).join('')}
function renderServices(catId='all'){const c=getActiveContent(),m=getActiveMedia(),box=document.getElementById('sg');if(!box)return;const items=(catId==='all'?c.services:c.services.filter(s=>s.cat===catId)).filter(s=>s.hidden!==true);box.innerHTML=items.length?items.map(s=>{const photo=m.servicePhotos?.[s.id]||'',icon=m.serviceIcons?.[s.id]||m.icons?.[s.cat]||'';return `<div class="sc"><div class="sc-img-wrap">${photo?`<img src="${photo}" alt="${s.name}"/>`:icon?`<img src="${icon}" alt=""/>`:`<div class="clinical-placeholder"><i class="fas fa-spa"></i></div>`}</div><h3>${s.name}</h3><p>${s.desc}</p><div class="sc-price">${s.price||''}</div><button type="button" class="sc-book" onclick="quickBook('${String(s.name).replace(/'/g,"\\'")}')">বুক করুন</button></div>`}).join(''):'<p>কোনো সেবা পাওয়া যায়নি।</p>';initScrollReveals(box)}
function filterServices(catId){document.querySelectorAll('.cpill').forEach(b=>{const active=b.dataset.category===catId;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});renderServices(catId)}
function quickBook(name){const sel=document.getElementById('custService');if(sel)sel.value=name;document.getElementById('sec-appointment')?.scrollIntoView({behavior:'smooth'})}
function initScrollReveals(root=document){const els=root.querySelectorAll('.sortable-section,.sc');if(!('IntersectionObserver' in window))return els.forEach(e=>e.classList.add('reveal-visible'));els.forEach(e=>e.classList.add('reveal-ready'));if(revealObserver)revealObserver.disconnect();revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('reveal-visible');revealObserver.unobserve(entry.target)}}),{threshold:.08});els.forEach(e=>revealObserver.observe(e))}

async function handleAppointmentSubmit(e){e.preventDefault();const c=getActiveContent();const name=document.getElementById('custName').value.trim(),phone=document.getElementById('custPhone').value.trim(),service=document.getElementById('custService').value,address=document.getElementById('custAddress').value.trim(),date=document.getElementById('custDate')?.value||'',time=document.getElementById('custTime')?.value||'',msg=document.getElementById('custMsg')?.value.trim()||'';if(!name||!phone||!service||!address)return alert('নাম, মোবাইল, সেবা ও ঠিকানা দিন');const booking={name,phone,service,address,date,time,msg,createdAt:new Date().toISOString()};const my=JSON.parse(localStorage.getItem('hundred_my_bookings')||'[]'),all=JSON.parse(localStorage.getItem('hundred_all_bookings')||'[]');my.unshift(booking);all.unshift(booking);localStorage.setItem('hundred_my_bookings',JSON.stringify(my));localStorage.setItem('hundred_all_bookings',JSON.stringify(all));if(c.admin.googleSheetWebAppUrl)fetch(c.admin.googleSheetWebAppUrl,{method:'POST',mode:'no-cors',headers:{'Content-Type':'application/json'},body:JSON.stringify(booking)}).catch(console.error);const waText=`নতুন অ্যাপয়েন্টমেন্টের অনুরোধ:\nরোগীর নাম: ${name}\nমোবাইল নম্বর: ${phone}\nচিকিৎসা/সেবা: ${service}\nপছন্দের তারিখ: ${date||'নির্ধারণ করা হয়নি'}\nপছন্দের সময়: ${time||'নির্ধারণ করা হয়নি'}\nঠিকানা: ${address}\nসমস্যার বিবরণ: ${msg||'নেই'}`;const status=document.getElementById('bookingStatus');if(status)status.innerText='✅ অ্যাপয়েন্টমেন্টের তথ্য WhatsApp-এ পাঠানো হচ্ছে';const waUrl=`https://wa.me/${c.contact.whatsapp}?text=${encodeURIComponent(waText)}`;const win=window.open(waUrl,'_blank');if(!win)window.location.href=waUrl}
function initPixel(){const c=getActiveContent(),box=document.getElementById('pixel-container');if(box&&c.admin.pixelCode)box.innerHTML=c.admin.pixelCode}
function openVisitorBookingsModal(){const list=JSON.parse(localStorage.getItem('hundred_my_bookings')||'[]');alert(list.length?'📋 আপনার অ্যাপয়েন্টমেন্ট:\n'+list.map(x=>`${x.service} — ${x.date||''} ${x.time||''}`).join('\n'):'কোনো অ্যাপয়েন্টমেন্ট নেই')}
function toggleMobileMenu(){const nav=document.getElementById('sec-navbar'),btn=document.getElementById('mobileMenuButton');const open=nav?.classList.toggle('mobile-menu-open');if(btn)btn.setAttribute('aria-expanded',String(Boolean(open)))}
function closeMobileMenu(){const nav=document.getElementById('sec-navbar'),btn=document.getElementById('mobileMenuButton');nav?.classList.remove('mobile-menu-open');if(btn)btn.setAttribute('aria-expanded','false')}

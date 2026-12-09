document.addEventListener('DOMContentLoaded', () => { init5SecAutoChat(); });

function init5SecAutoChat() {
  const c = getActiveContent();
  const callBtn = document.getElementById('chatCallLink');
  const waBtn = document.getElementById('chatWaLink');
  const orderBtn = document.getElementById('chatMsLink');
  if (callBtn) callBtn.href = `tel:+88${c.contact.phone}`;
  if (waBtn) waBtn.href = `https://wa.me/${c.contact.whatsapp}`;
  if (orderBtn) orderBtn.href = `https://wa.me/${c.contact.whatsapp}`;
  setTimeout(() => { const win = document.getElementById('chat-window'); if (win?.classList.contains('hidden')) win.classList.remove('hidden'); }, 5000);
}

function toggleChatWindow() { const win = document.getElementById('chat-window'); if (win) win.classList.toggle('hidden'); }

function sendChatMessage() {
  const inp = document.getElementById('chatInput');
  const txt = inp?.value.trim();
  if (!txt) return;
  const body = document.getElementById('chatBody');
  body.insertAdjacentHTML('beforeend', `<div class="cmsg user"></div>`);
  body.lastElementChild.textContent = txt;
  inp.value = '';
  const lower = txt.toLowerCase();
  let answer = 'আপনি লেজার ট্রিটমেন্ট, হিজামা, ফেসিয়াল বা MBBS পরামর্শ—যেকোনো সেবার প্রশ্ন করতে পারেন। অ্যাপয়েন্টমেন্ট নিতে WhatsApp-এ মেসেজ দিন।';
  if (/হিজামা|cupping/.test(lower)) answer = 'ইসলামিক হিজামা থেরাপিতে পিঠের ব্যথা, মাইগ্রেন ও টক্সিন দূরীকরণে জীবাণুমুক্ত পরিবেশে সেবা দেওয়া হয়। বুক করতে কল বা WhatsApp করুন।';
  else if (/ফেসিয়াল|facial|হাইড্রা|carbon/.test(lower)) answer = 'আমাদের Carbon Laser Facial ও Hydrafacial সেবা ত্বকের ডিপ ক্লিনিং ও গ্লো বাড়ায়। প্রথম ভিজিটে ২০% ছাড় রয়েছে।';
  else if (/লেজার|laser|ট্যাটু|মাছি|দাগ/.test(lower)) answer = 'লেজার হেয়ার রিমুভাল, CO2, ট্যাটু ও দাগ অপসারণসহ বিভিন্ন লেজার সেবা উপলভ্য। নির্দিষ্ট মূল্য ও সেশন জানতে WhatsApp করুন।';
  else if (/ডাক্তার|consult|পরামর্শ|mbbs/.test(lower)) answer = 'অভিজ্ঞ MBBS স্কিন স্পেশালিস্ট থেকে ত্বক ও চুলের পরীক্ষা ও পরামর্শ নিতে অ্যাপয়েন্টমেন্ট নিন।';
  setTimeout(() => { body.insertAdjacentHTML('beforeend', `<div class="cmsg bot"></div>`); body.lastElementChild.textContent = answer; body.scrollTop = body.scrollHeight; }, 600);
}

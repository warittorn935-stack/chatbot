const icons = {
  home: '<path d="m3 11 9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
  book: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 16h8M8 7h8"/>',
  edit: '<path d="M12 5H5v15h15v-8M10 15l2-5 7-7 3 3-7 7z"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M2 20v-2a7 7 0 0 1 14 0v2zM16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 4 5v1h-4"/>',
  messages: '<path d="M3 5h13v10H9l-4 3v-3H3zM18 9h3v10h-3v3l-4-3h-3"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3M12 17h.01"/>',
  user: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="9" r="3"/><path d="M6 19a6 6 0 0 1 12 0"/>',
  search: '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',
  chat: '<path d="M3 4h18v13H10l-5 4v-4H3z"/><path d="M7 10h.1M12 10h.1M17 10h.1"/>',
  check: '<path d="m5 12 4 4 10-10"/>',
  file: '<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8M8 17h6"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5zM6 12v5q6 5 12 0v-5M21 10v7"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v5M17 3v5M3 10h18M7 14h3M14 14h3"/>',
  phone: '<path d="M5 3 3 6q2 12 15 15l3-3-5-4-3 3q-5-2-7-7l3-3z"/>',
  pin: '<path d="M12 22s-7-9-7-14a7 7 0 0 1 14 0c0 5-7 14-7 14z"/><circle cx="12" cy="8" r="2"/>',
  mail: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="m3 7 9 7 9-7"/>',
  megaphone: '<path d="M3 9h6l11-5v16L9 15H3zM7 15l2 6h4l-2-5"/>',
  bell: '<path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20h4"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  paperclip: '<path d="m8 13 8-8a4 4 0 0 1 6 6L11 22a6 6 0 0 1-8-8L14 3M7 16l10-10"/>',
  mic: '<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/>'
};
function paintIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach(el => {
    if (el.dataset.painted) return;
    el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:none">' + (icons[el.dataset.icon] || '') + '</svg>';
    el.dataset.painted = 'true';
  });
}
const directories = [
  ['file', 'งานทะเบียนและรับสมัคร', 2, 'ขอข้อมูลงานทะเบียนและรับสมัคร'],
  ['cap', 'สาขาวิชาที่เปิดสอน ปวช. / ปวส.', 3, 'อยากทราบสาขาวิชาที่เปิดสอน ปวช. / ปวส.'],
  ['calendar', 'ปฏิทินการศึกษา 2569', 3, 'ขอรายละเอียดปฏิทินการศึกษา 2569'],
  ['cap', 'ทุนการศึกษา (กยศ.)', 3, 'ขอข้อมูลทุนการศึกษา กยศ.'],
  ['file', 'ระเบียบการรับสมัคร', 5, 'ขอดูระเบียบการสมัคร ปวช.'],
  ['users', 'งานแนะแนวอาชีพ', 2, 'ขอข้อมูลงานแนะแนวอาชีพ'],
  ['phone', 'ติดต่อสำนักงาน (037-212220)', 1, 'ขอข้อมูลติดต่อสำนักงาน']
];
const replies = [
  ['ดูระเบียบการสมัคร ปวช.', 'ขอดูระเบียบการสมัคร ปวช.'],
  ['รายละเอียดแผนกช่าง', 'ขอรายละเอียดแผนกช่างอุตสาหกรรม'],
  ['รายละเอียดแผนกพาณิชยกรรม', 'ขอรายละเอียดแผนกพาณิชยกรรม'],
  ['สมัครเรียนออนไลน์', 'ขอข้อมูลสมัครเรียนออนไลน์']
];
const directoryList = document.querySelector('#directory-list');
directories.forEach(([icon, label, count, question]) => {
  const button = document.createElement('button');
  button.className = 'directory-item';
  const symbol = document.createElement('span');
  symbol.className = 'item-icon';
  symbol.dataset.icon = icon;
  const title = document.createElement('span');
  title.className = 'item-label'; title.textContent = label;
  const badge = document.createElement('span');
  badge.className = 'badge'; badge.textContent = count;
  button.append(symbol, title, badge);
  button.addEventListener('click', () => sendMessage(question));
  directoryList.append(button);
});
const messages = document.querySelector('#messages');
const input = document.querySelector('#message');
const send = document.querySelector('#send');
const status = document.querySelector('#input-status');
let busy = false;
let activeRequest = null;
function scrollBottom() { messages.scrollTop = messages.scrollHeight; }
function addMessage(text, role = 'bot') {
  const row = document.createElement('div');
  row.className = 'message-row ' + role;
  if (role === 'bot') {
    const avatar = document.createElement('img');
    avatar.className = 'avatar'; avatar.src = '/seal.png'; avatar.alt = 'วิทยาลัย';
    row.append(avatar);
  }
  const bubble = document.createElement('div');
  bubble.className = 'bubble'; bubble.textContent = text;
  row.append(bubble); messages.append(row); scrollBottom();
  return row;
}
function addReplies() {
  const group = document.createElement('div');
  group.className = 'quick-replies';
  replies.forEach(([label, question]) => {
    const button = document.createElement('button');
    button.type = 'button'; button.textContent = label;
    button.addEventListener('click', () => sendMessage(question));
    group.append(button);
  });
  messages.append(group);
}
function showStatus(text) { status.textContent = text; status.hidden = !text; }
function setBusy(value) {
  busy = value; send.disabled = value; input.disabled = value;
  document.querySelectorAll('[data-route]').forEach(link => link.setAttribute('aria-disabled', String(value)));
  document.querySelectorAll('[data-question], .directory-item, .quick-replies button, #search-form button, .retry').forEach(el => { el.disabled = value; });
}
async function sendMessage(raw, retry = false, focusAfter = true) {
  const message = raw.trim();
  if (busy || !message) return;
  if (!retry) addMessage(message, 'user');
  document.querySelectorAll('.retry').forEach(el => el.remove());
  input.value = ''; showStatus(''); setBusy(true);
  const loading = addMessage('กำลังพิมพ์คำตอบ…');
  loading.querySelector('.bubble').classList.add('typing');
  const controller = new AbortController();
  activeRequest = controller;
  try {
    const response = await fetch('/api/chat', {
      signal: controller.signal,
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    const data = await response.json();
    if (activeRequest !== controller) return;
    loading.remove();
    if (!response.ok) {
      const row = addMessage(data.error || 'เกิดข้อผิดพลาด กรุณาลองใหม่');
      if (response.status === 429 || response.status >= 500) {
        const retryButton = document.createElement('button');
        retryButton.className = 'retry'; retryButton.textContent = 'ลองใหม่';
        retryButton.addEventListener('click', () => sendMessage(message, true));
        row.querySelector('.bubble').append(document.createElement('br'), retryButton);
      }
    } else {
      addMessage(data.answer || 'ยังไม่มีข้อมูล กรุณาโทร 037-212220');
      addReplies();
    }
  } catch {
    if (activeRequest !== controller) return;
    loading.remove();
    const row = addMessage('เชื่อมต่อไม่ได้ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองใหม่');
    const button = document.createElement('button');
    button.className = 'retry'; button.textContent = 'ลองใหม่';
    button.addEventListener('click', () => sendMessage(message, true));
    row.querySelector('.bubble').append(document.createElement('br'), button);
  } finally {
    if (activeRequest === controller) {
      activeRequest = null; setBusy(false); scrollBottom();
      if (focusAfter) input.focus();
    }
  }
}
// ตัวอย่างบทสนทนาตามภาพอ้างอิง ใช้ข้อมูลชุดเดียวกับ knowledge.json
const divider = document.createElement('div');
divider.className = 'date-divider';
divider.textContent = 'วันนี้, ' + new Intl.DateTimeFormat('th-TH', { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', timeZone: 'Asia/Bangkok' }).format(new Date()).replace('.', ':') + ' น.';
messages.append(divider);
addMessage('สวัสดีครับ ยินดีต้อนรับสู่ระบบแชทบอท วิทยาลัยการอาชีพปราจีนบุรี ยินดีให้ข้อมูลการรับสมัครเรียนหลักสูตร ปวช. และ ปวส. รวมถึงงานบริการนักศึกษาครับ');
addMessage('อยากทราบสาขาวิชาที่เปิดสอนในระดับ ปวช. ครับ', 'user');
const example = addMessage('');
const bubble = example.querySelector('.bubble');
const intro = document.createElement('p');
intro.textContent = 'วิทยาลัยการอาชีพปราจีนบุรี เปิดสอนหลักสูตรประกาศนียบัตรวิชาชีพ (ปวช.) ปีการศึกษา 2569 ทั้งหมด 8 สาขาวิชา ดังนี้';
bubble.append(intro);
const list = document.createElement('ul');
[
  ['ประเภทวิชาอุตสาหกรรม', ['ช่างยนต์ 🚗', 'ช่างไฟฟ้ากำลัง ⚡', 'ช่างอิเล็กทรอนิกส์ ⚙']],
  ['ประเภทวิชาพาณิชยกรรม / บริหารธุรกิจ', ['การบัญชี', 'เทคโนโลยีธุรกิจดิจิทัล', 'การท่องเที่ยว', 'ธุรกิจเสริมสวย', 'ธุรกิจค้าปลีก']]
].forEach(([title, items], index) => {
  const li = document.createElement('li');
  const strong = document.createElement('strong'); strong.textContent = title;
  const ol = document.createElement('ol'); ol.start = index ? 4 : 1;
  items.forEach(item => { const entry = document.createElement('li'); entry.textContent = item; ol.append(entry); });
  li.append(strong, ol); list.append(li);
});
bubble.append(list);
const end = document.createElement('p'); end.textContent = 'ท่านสามารถคลิกดูรายละเอียดหลักสูตรหรือขั้นตอนการสมัครเรียนได้ทันทีครับ';
bubble.append(end);
addReplies();
document.querySelector('#chat-form').addEventListener('submit', e => { e.preventDefault(); sendMessage(input.value); });
document.querySelectorAll('[data-question]').forEach(button => button.addEventListener('click', () => sendMessage(button.dataset.question)));
document.querySelector('#search-form').addEventListener('submit', e => {
  e.preventDefault();
  const search = document.querySelector('#search');
  if (search.value.trim()) { sendMessage(search.value); search.value = ''; }
});
const dialog = document.querySelector('#profile-dialog');
document.querySelector('#profile').addEventListener('click', () => dialog.showModal());
document.querySelector('#close-profile').addEventListener('click', () => dialog.close());
document.querySelector('#close-notice').addEventListener('click', () => { document.querySelector('#notice').hidden = true; });
document.querySelector('#load-map').addEventListener('click', () => {
  const frame = document.createElement('iframe');
  frame.title = 'แผนที่วิทยาลัยการอาชีพปราจีนบุรี';
  frame.src = 'https://maps.google.com/maps?q=' + encodeURIComponent('วิทยาลัยการอาชีพปราจีนบุรี') + '&output=embed';
  frame.referrerPolicy = 'no-referrer-when-downgrade';
  document.querySelector('#map-frame').replaceChildren(frame);
  document.querySelector('.map-link').classList.add('visible');
});
document.querySelector('#attach').addEventListener('click', () => document.querySelector('#file').click());
document.querySelector('#file').addEventListener('change', async e => {
  const file = e.target.files[0]; e.target.value = '';
  if (!file) return;
  if (!file.name.toLowerCase().endsWith('.txt') || file.size > 8000) { showStatus('กรุณาเลือกไฟล์ .txt ขนาดไม่เกิน 8 KB'); return; }
  try {
    const text = await file.text();
    if (text.length > 2000) { showStatus('ข้อความในไฟล์ต้องไม่เกิน 2,000 ตัวอักษร'); return; }
    input.value = text.trim(); input.focus(); showStatus('นำข้อความจากไฟล์มาใส่ช่องพิมพ์แล้ว');
  } catch { showStatus('อ่านไฟล์ไม่ได้ กรุณาลองใหม่'); }
});
document.querySelector('#mic').addEventListener('click', () => {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) { showStatus('เบราว์เซอร์นี้ไม่รองรับการป้อนด้วยเสียง กรุณาพิมพ์ข้อความแทน'); return; }
  const recognition = new Recognition();
  recognition.lang = 'th-TH';
  recognition.onstart = () => showStatus('กำลังรับเสียง…');
  recognition.onresult = e => { input.value = e.results[0][0].transcript.slice(0, 2000); input.focus(); showStatus(''); };
  recognition.onerror = () => showStatus('ไม่สามารถรับเสียงได้ กรุณาตรวจสอบสิทธิ์ไมโครโฟน');
  recognition.onend = () => { if (status.textContent === 'กำลังรับเสียง…') showStatus(''); };
  try { recognition.start(); } catch { showStatus('ไม่สามารถเริ่มรับเสียงได้'); }
});
paintIcons();

const themeToggle = document.querySelector('#theme-toggle');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
let themePreference;
try { themePreference = localStorage.getItem('pic-theme'); } catch {}
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const dark = theme === 'dark';
  const label = dark ? 'เปิดธีมสว่าง' : 'เปิดธีมมืด';
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeToggle.setAttribute('aria-label', label);
  themeToggle.title = label;
}
applyTheme(document.documentElement.dataset.theme || 'light');
themeToggle.addEventListener('click', () => {
  themePreference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('pic-theme', themePreference); } catch {}
  applyTheme(themePreference);
});
systemTheme.addEventListener('change', event => {
  if (themePreference !== 'light' && themePreference !== 'dark') applyTheme(event.matches ? 'dark' : 'light');
});
window.addEventListener('storage', event => {
  if (event.key !== 'pic-theme' && event.key !== null) return;
  themePreference = event.newValue;
  applyTheme(themePreference === 'dark' || (themePreference !== 'light' && systemTheme.matches) ? 'dark' : 'light');
});

const routeQuestions = {
  '/home': 'แนะนำวิทยาลัยการอาชีพปราจีนบุรี',
  '/courses': 'อยากทราบสาขาวิชาที่เปิดสอน',
  '/admissions': 'ขอข้อมูลรับสมัครออนไลน์',
  '/student-services': 'ขอข้อมูลบริการนักเรียน-นักศึกษา',
  '/contact': 'ขอข้อมูลติดต่อสถาบัน',
  '/chat': null
};
const routeLinks = [...document.querySelectorAll('[data-route]')];
const savedViews = new Map();
const welcomeNodes = [...messages.childNodes].slice(0, 2).map(node => node.cloneNode(true));
let currentViewId;
function currentRoute() {
  const path = location.pathname.length > 1 && location.pathname.endsWith('/') ? location.pathname.slice(0, -1) : location.pathname;
  return Object.hasOwn(routeQuestions, path) ? path : '/chat';
}
function newViewId() {
  return window.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
}
function markRoute(path) {
  routeLinks.forEach(link => {
    const selected = link.dataset.route === path;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const label = routeLinks.find(link => link.dataset.route === path)?.textContent.trim();
  document.title = (label || 'ระบบแชทบอท') + ' | วิทยาลัยการอาชีพปราจีนบุรี';
}
function stopPendingRouteRequest() {
  if (!activeRequest) return;
  const request = activeRequest;
  activeRequest = null;
  request.abort();
  messages.querySelectorAll('.typing').forEach(bubble => bubble.closest('.message-row')?.remove());
  addMessage('ยกเลิกการรอคำตอบเมื่อเปลี่ยนหน้า');
  setBusy(false);
}
function saveView() {
  if (!currentViewId) return;
  savedViews.set(currentViewId, {
    nodes: [...messages.childNodes],
    scroll: messages.scrollTop,
    draft: input.value
  });
}
function showFreshRoute(path) {
  messages.replaceChildren(...welcomeNodes.map(node => node.cloneNode(true)));
  input.value = '';
  showStatus('');
  markRoute(path);
  const question = routeQuestions[path];
  if (question) sendMessage(question, false, false);
  else { addReplies(); scrollBottom(); }
}
function restoreView(id, path) {
  const view = savedViews.get(id);
  if (!view) { showFreshRoute(path); return; }
  messages.replaceChildren(...view.nodes);
  input.value = view.draft;
  showStatus('');
  markRoute(path);
  messages.scrollTop = view.scroll;
}
history.scrollRestoration = 'manual';
currentViewId = history.state?.picRouteId || newViewId();
history.replaceState({ ...history.state, picRouteId: currentViewId }, '', location.href);
const initialRoute = currentRoute();
markRoute(initialRoute);
if (initialRoute !== '/chat') showFreshRoute(initialRoute);
routeLinks.forEach(link => link.addEventListener('click', event => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (busy || link.dataset.route === currentRoute()) return;
  saveView();
  const path = link.dataset.route;
  currentViewId = newViewId();
  history.pushState({ picRouteId: currentViewId }, '', path);
  showFreshRoute(path);
}));
window.addEventListener('popstate', event => {
  stopPendingRouteRequest();
  saveView();
  currentViewId = event.state?.picRouteId || newViewId();
  if (!event.state?.picRouteId) history.replaceState({ ...event.state, picRouteId: currentViewId }, '', location.href);
  restoreView(currentViewId, currentRoute());
});

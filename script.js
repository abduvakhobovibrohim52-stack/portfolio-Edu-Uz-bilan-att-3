/* ══ NAVIGATION ══ */
let currentView = 'home';
 
function openView(id) {
  document.getElementById(currentView).classList.remove('active');
  document.getElementById(id).classList.add('active');
  currentView = id;
  window.scrollTo(0,0);
}
function goHome() { openView('home'); }
 
/* ══ THEME ══ */
let theme = localStorage.getItem('pf-theme') || 'dark';
applyTheme();
 
function toggleTheme() {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('pf-theme', theme);
  applyTheme();
}
function applyTheme() {
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('themeIcon').textContent = theme === 'dark' ? '☀️' : '🌙';
  document.getElementById('themeLbl').textContent   = theme === 'dark' ? 'Day'  : 'Night';
}
 
/* ══════════════════════════════════
   TODO
══════════════════════════════════ */
let todos = JSON.parse(localStorage.getItem('pf-todos') || '[]');
let todoFilter = 'all';
 
function saveTodos() { localStorage.setItem('pf-todos', JSON.stringify(todos)); }
 
function todoAdd() {
  const inp = document.getElementById('todoInput');
  const txt = inp.value.trim();
  if (!txt) { showToast('Type a task first!', 'err'); return; }
  todos.unshift({ id: Date.now(), text: txt, done: false });
  saveTodos(); todoRender(); inp.value = '';
  showToast('Task added ✓', 'ok');
}
 
function todoToggle(id) {
  const t = todos.find(t => t.id === id);
  if (t) { t.done = !t.done; saveTodos(); todoRender(); }
}
 
function todoDel(id) {
  todos = todos.filter(t => t.id !== id);
  saveTodos(); todoRender();
  showToast('Task removed', '');
}
 
function setFilter(f, btn) {
  todoFilter = f;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  todoRender();
}
 
function todoRender() {
  const list = document.getElementById('todoList');
  const done = todos.filter(t => t.done).length;
  document.getElementById('todo-stats').textContent =
    `${todos.length} task${todos.length !== 1 ? 's' : ''} · ${done} done`;
 
  const visible = todos.filter(t =>
    todoFilter === 'all'    ? true :
    todoFilter === 'active' ? !t.done :
    t.done
  );
 
  if (todos.length === 0) {
    list.innerHTML = `<div class="todo-empty"><div class="todo-empty-icon">📋</div><div>No tasks yet</div></div>`;
    return;
  }
  if (visible.length === 0) {
    list.innerHTML = `<div class="todo-empty"><div class="todo-empty-icon">🔍</div><div>Nothing here</div></div>`;
    return;
  }
  list.innerHTML = visible.map(t => `
    <div class="todo-item ${t.done ? 'done' : ''}">
      <div class="todo-check" onclick="todoToggle(${t.id})">${t.done ? '✓' : ''}</div>
      <div class="todo-text">${escH(t.text)}</div>
      <button class="todo-del" onclick="todoDel(${t.id})">🗑️</button>
    </div>
  `).join('');
}
todoRender();
 
/* ══════════════════════════════════
   CONTACTS
══════════════════════════════════ */
const C_COLORS = [
  'linear-gradient(135deg,#6c63ff,#a78bfa)',
  'linear-gradient(135deg,#ff6584,#ff8fa3)',
  'linear-gradient(135deg,#43e97b,#38f9d7)',
  'linear-gradient(135deg,#fa8231,#f7b731)',
  'linear-gradient(135deg,#0abde3,#48dbfb)',
  'linear-gradient(135deg,#8854d0,#a55eea)',
  'linear-gradient(135deg,#20bf6b,#01a3a4)',
  'linear-gradient(135deg,#ee5a24,#ffc312)',
];
let contacts = JSON.parse(localStorage.getItem('pf-contacts') || '[]');

function saveCon() { localStorage.setItem('pf-contacts', JSON.stringify(contacts)); }
function cInitials(n) { return n.trim().split(/\s+/).map(w=>w[0]).join('').slice(0,2).toUpperCase(); }
function cColor(n) {
  let h=0; for(let c of n) h=(h*31+c.charCodeAt(0))&0xffffffff;
  return C_COLORS[Math.abs(h) % C_COLORS.length];
}
 
function cAdd() {
  const name  = document.getElementById('cName').value.trim();
  const phone = document.getElementById('cPhone').value.trim();
  if (!name)  { showToast('Enter a name', 'err'); return; }
  if (!phone) { showToast('Enter a phone', 'err'); return; }
  contacts.unshift({ id: Date.now(), name, phone });
  saveCon(); cRender();
  document.getElementById('cName').value = '';
  document.getElementById('cPhone').value = '';
  showToast('Contact added!', 'ok');
}
 
function cDel(id) {
  contacts = contacts.filter(c => c.id !== id);
  saveCon(); cRender();
  showToast('Removed', '');
}
 
function cRender() {
  const q = document.getElementById('cSearch').value.toLowerCase();
  const list = document.getElementById('cList');
  const n = contacts.length;
  document.getElementById('cCounter').textContent =
    n + (n === 1 ? ' contact' : ' contacts');
 
  const filtered = contacts.filter(c =>
    c.name.toLowerCase().includes(q) || c.phone.toLowerCase().includes(q)
  );
 
  if (contacts.length === 0) {
    list.innerHTML = `<div class="c-empty"><div class="c-empty-icon">📭</div><div>No contacts yet</div></div>`;
    return;
  }
  if (filtered.length === 0) {
    list.innerHTML = `<div class="c-empty"><div>🔎 No results for "<strong>${escH(q)}</strong>"</div></div>`;
    return;
  }
  list.innerHTML = filtered.map(c => `
    <div class="c-card">
      <div class="c-avatar" style="background:${cColor(c.name)}">${cInitials(c.name)}</div>
      <div class="c-info">
        <div class="c-name">${escH(c.name)}</div>
        <div class="c-phone">📞 ${escH(c.phone)}</div>
      </div>
      <button class="c-del" onclick="cDel(${c.id})">🗑️</button>
    </div>
  `).join('');
}
 
// Enter support for contacts
document.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const id = document.activeElement.id;
    if (id === 'cName' || id === 'cPhone') cAdd();
    if (id === 'todoInput') todoAdd();
  }
});
cRender();
 
/* ══════════════════════════════════
   CALCULATOR
══════════════════════════════════ */
let cExpr = '', cResult = null, cFresh = false;
 
function ckeyUpdate(val, exprVal) {
  const m = document.getElementById('calcMain');
  const e = document.getElementById('calcExpr');
  m.textContent = val; e.textContent = exprVal ?? '';
  m.classList.remove('pop'); void m.offsetWidth; m.classList.add('pop');
}
 
function cRipple(btn) {
  const r = document.createElement('span');
  r.className = 'ckey-ripple';
  const s = Math.max(btn.offsetWidth, btn.offsetHeight) * 1.4;
  r.style.cssText = `width:${s}px;height:${s}px;left:${btn.offsetWidth/2-s/2}px;top:${btn.offsetHeight/2-s/2}px`;
  btn.appendChild(r); setTimeout(()=>r.remove(), 520);
}
 
function cfmt(n) {
  if (Math.abs(n) > 1e12 || (Math.abs(n) < 1e-6 && n !== 0))
    return parseFloat(n.toPrecision(8)).toExponential();
  return parseFloat(n.toPrecision(10)).toString();
}
 
function ckey(val, btn) {
  if (btn.offsetWidth) cRipple(btn);
  const digits = '0123456789', ops = '+-*/';
 
  if (val === 'C') {
    cExpr = ''; cResult = null; cFresh = false;
    ckeyUpdate('0', ''); return;
  }
  if (val === '+/-') {
    if (cExpr === '' && cResult !== null) {
      cResult = -cResult; ckeyUpdate(cfmt(cResult), '');
    } else {
      let m = cExpr.match(/([-+*/]?)(-?\d+\.?\d*)$/);
      if (m) { let num = parseFloat(m[2]); cExpr = cExpr.slice(0, cExpr.length - m[2].length) + (-num); ckeyUpdate(cExpr, ''); }
    }
    return;
  }
  if (val === '%') {
    try { let v = eval(cExpr || '0') / 100; cExpr = cfmt(v); ckeyUpdate(cExpr, ''); } catch(e){}
    return;
  }
  if (val === '=') {
    if (!cExpr) return;
    try {
      let res = Function('"use strict";return('+cExpr+')')();
      if (!isFinite(res)) throw 0;
      ckeyUpdate(cfmt(res), cExpr + ' =');
      cResult = res; cExpr = cfmt(res); cFresh = true;
    } catch(e) {
      const d = document.getElementById('calcDisp');
      d.classList.remove('cerr'); void d.offsetWidth; d.classList.add('cerr');
      ckeyUpdate('Error', cExpr); cExpr = '';
      setTimeout(()=>d.classList.remove('cerr'), 400);
    }
    return;
  }
  if (ops.includes(val)) {
    cFresh = false;
    if (cExpr && ops.includes(cExpr.slice(-1))) cExpr = cExpr.slice(0,-1) + val;
    else cExpr += val;
    ckeyUpdate(val==='*'?'×':val==='/'?'÷':val, cExpr); return;
  }
  if (val === '.' && cExpr.split(/[+\-*/]/).pop().includes('.')) return;
  if (cFresh && digits.includes(val)) { cExpr = val; cFresh = false; }
  else cExpr += val;
  let parts = cExpr.split(/(?<=[+\-*/])/);
  ckeyUpdate(parts[parts.length-1] || '0', cExpr);
}
 
// Keyboard for calc
document.addEventListener('keydown', e => {
  if (currentView !== 'calc') return;
  const map = {'0':'0','1':'1','2':'2','3':'3','4':'4','5':'5','6':'6','7':'7','8':'8','9':'9',
    '+':'+','-':'-','*':'*','/':'/','%':'%','.':'.','Enter':'=','=':'=','Backspace':'back','Escape':'C','Delete':'C'};
  const v = map[e.key]; if (!v) return; e.preventDefault();
  if (v === 'back') {
    if (cExpr.length > 0) {
      cExpr = cExpr.slice(0,-1);
      let parts = cExpr.split(/(?<=[+\-*/])/);
      ckeyUpdate((parts[parts.length-1]) || '0', cExpr);
    }
    return;
  }
  ckey(v, { offsetWidth:0, offsetHeight:0, appendChild:()=>{} });
});
 
/* ══════════════════════════════════
   GAME: Rock · Paper · Scissors
══════════════════════════════════ */
(function(){
  const GEMOJI = { rock:'✊', paper:'🖐️', scissors:'✌️' };
  const GCHOICES = ['rock','paper','scissors'];
  const GWINS = { rock:'scissors', paper:'rock', scissors:'paper' };
  let gScores = {player:0, bot:0}, gPlaying = false;
 
  const gPlayerWrap  = document.getElementById('player-wrap');
  const gBotWrap     = document.getElementById('bot-wrap');
  const gBadge       = document.getElementById('result-badge');
  const gScorePlayer = document.getElementById('score-player');
  const gScoreBot    = document.getElementById('score-bot');
  const gBtns        = document.querySelectorAll('.gchoice-btn');
 
  function gSetDisabled(s){ gBtns.forEach(b=>b.classList.toggle('gdisabled',s)); }
  function gSleep(ms){ return new Promise(r=>setTimeout(r,ms)); }
 
  async function gPlay(choice) {
    if (gPlaying) return;
    gPlaying = true;
    gSetDisabled(true);
    gBadge.className = 'gresult-badge';
    gBadge.textContent = '';
    gPlayerWrap.classList.remove('gglow-win','gglow-lose');
    gBotWrap.classList.remove('gglow-win','gglow-lose');
    gPlayerWrap.textContent = '✊';
    gBotWrap.textContent    = '✊';
 
    gPlayerWrap.classList.add('gshaking');
    gBotWrap.classList.add('gshaking');
 
    for (let i = 3; i >= 1; i--) {
      gBadge.innerHTML = '<span class="gcountdown">' + i + '</span>';
      await gSleep(500);
    }
    gBadge.innerHTML = '';
 
    gPlayerWrap.classList.remove('gshaking');
    gBotWrap.classList.remove('gshaking');
 
    const bot = GCHOICES[Math.floor(Math.random() * 3)];
    gPlayerWrap.textContent = GEMOJI[choice];
    gBotWrap.textContent    = GEMOJI[bot];
    await gSleep(250);
 
    let result;
    if (choice === bot) result = 'draw';
    else if (GWINS[choice] === bot) result = 'win';
    else result = 'lose';
 
    if (result === 'win') {
      gPlayerWrap.classList.add('gglow-win'); gBotWrap.classList.add('gglow-lose');
      gBadge.textContent = '🏆 YOU WIN!'; gBadge.classList.add('gwin');
      gScores.player++; gBump(gScorePlayer);
    } else if (result === 'lose') {
      gBotWrap.classList.add('gglow-win'); gPlayerWrap.classList.add('gglow-lose');
      gBadge.textContent = '💀 YOU LOSE'; gBadge.classList.add('glose');
      gScores.bot++; gBump(gScoreBot);
    } else {
      gBadge.textContent = '🤝 DRAW'; gBadge.classList.add('gdraw');
    }
 
    gScorePlayer.textContent = gScores.player;
    gScoreBot.textContent    = gScores.bot;
    await gSleep(2000);
 
    gPlayerWrap.classList.remove('gglow-win','gglow-lose');
    gBotWrap.classList.remove('gglow-win','gglow-lose');
    gBadge.className = 'gresult-badge'; gBadge.textContent = '';
    gSetDisabled(false); gPlaying = false;
  }
 
  function gBump(el) {
    el.classList.remove('gbump'); void el.offsetWidth; el.classList.add('gbump');
    el.addEventListener('animationend', ()=>el.classList.remove('gbump'), {once:true});
  }
 
  gBtns.forEach(btn => btn.addEventListener('click', ()=>gPlay(btn.dataset.choice)));
})();
 
/* ══ HELPERS ══ */
function escH(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
let toastT;
function showToast(msg, type) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.className = 'toast show ' + (type||'');
  clearTimeout(toastT); toastT = setTimeout(()=>t.classList.remove('show'), 2200);
}

let qwe = document.getElementById("qwe")

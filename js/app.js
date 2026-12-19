import { profiles } from '../data/profiles.js';
import { createDeck } from './deck.js';
import { leftSwipeLine, RESHUFFLE_LINE, INSTAGRAM_URL } from './copy.js';
import { attachSwipe, throwCard } from './swipe.js';

const $ = (id) => document.getElementById(id);
const byId = new Map(profiles.map((p) => [p.id, p]));
const deck = createDeck(profiles.map((p) => p.id));

// Nothing here is sent anywhere. Her name lives in this tab only.
const store = {
  get(k) { try { return sessionStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { sessionStorage.setItem(k, v); } catch {} },
};

const state = {
  name: store.get('sd_name') || '',
  leftSwipes: 0,
  reshuffleShown: false,
  current: null,
  card: null,
};

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text; // text only, never markup
  return n;
}

function show(id) {
  for (const s of document.querySelectorAll('.screen')) s.hidden = s.id !== id;
  if (id === 'name') setTimeout(() => $('name-input').focus(), 50);
}

// ---------- sign-up ----------
for (const b of document.querySelectorAll('[data-go]')) {
  b.addEventListener('click', () => show(b.dataset.go));
}

const nameInput = $('name-input');
const cleanName = () => nameInput.value.trim().slice(0, 30);
nameInput.addEventListener('input', () => { $('name-next').disabled = cleanName() === ''; });
nameInput.addEventListener('keydown', (e) => { if (e.key === 'Enter' && cleanName()) $('name-next').click(); });
$('name-next').addEventListener('click', () => {
  state.name = cleanName();
  if (!state.name) return;
  store.set('sd_name', state.name);
  show('looking');
});

$('gate-yes').addEventListener('click', () => {
  store.set('sd_in', '1');
  enterDeck();
});

// ---------- deck ----------
function photoBlock(profile, onTap) {
  const wrap = el('div', 'photo');
  let index = 0;
  const dots = el('div', 'dots');

  function placeholder() {
    wrap.querySelector('img')?.remove();
    if (!wrap.querySelector('.placeholder')) wrap.prepend(el('div', 'placeholder', profile.headline));
  }

  function render() {
    wrap.querySelector('img')?.remove();
    wrap.querySelector('.placeholder')?.remove();
    const src = profile.photos[index];
    if (!src) { placeholder(); return; }
    const img = el('img');
    img.alt = profile.headline;
    img.draggable = false;
    img.addEventListener('error', placeholder);
    img.src = src;
    wrap.prepend(img);
    [...dots.children].forEach((d, i) => d.classList.toggle('on', i === index));
  }

  if (profile.photos.length > 1) {
    for (let i = 0; i < profile.photos.length; i++) dots.append(el('i'));
    wrap.append(dots);
  }
  wrap.append(el('div', 'stamp like', 'SEAN'), el('div', 'stamp nope', 'STILL SEAN'));

  wrap.addEventListener('click', (e) => {
    if (onTap()) return;
    if (profile.photos.length < 2) return;
    const r = wrap.getBoundingClientRect();
    const forward = e.clientX - r.left > r.width / 2;
    index = Math.max(0, Math.min(profile.photos.length - 1, index + (forward ? 1 : -1)));
    render();
  });

  render();
  return wrap;
}

function buildCard(profile) {
  const card = el('article', 'card');
  card.append(photoBlock(profile, () => card.dataset.dragged === '1'));
  const info = el('div', 'info');
  info.append(
    el('h2', 'who', profile.age ? `Sean, ${profile.age}` : 'Sean'),
    el('p', 'where', profile.city),
    el('p', 'headline', profile.headline),
  );
  for (const pr of profile.prompts) {
    const box = el('div', 'prompt');
    box.append(el('p', 'q', pr.q), el('p', 'a', pr.a));
    info.append(box);
  }
  card.append(info);
  return card;
}

function dealNext() {
  const { id, reshuffled } = deck.next();
  state.current = byId.get(id);
  const stage = $('stage');
  stage.replaceChildren();
  state.card = buildCard(state.current);
  stage.append(state.card);
  attachSwipe(state.card, decide);
  if (reshuffled && !state.reshuffleShown) {
    state.reshuffleShown = true;
    toast(RESHUFFLE_LINE, 3200);
    return true;
  }
  return false;
}

let toastTimer;
function toast(text, ms = 2200) {
  const t = $('toast');
  t.textContent = text;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, ms);
}

function decide(dir) {
  if (dir === 'right') {
    showMatch(state.current);
  } else {
    state.leftSwipes += 1;
    // the reshuffle line, the one time it fires, wins over the left-swipe line
    if (!dealNext()) toast(leftSwipeLine(state.leftSwipes));
  }
}

$('btn-left').addEventListener('click', () => state.card && throwCard(state.card, 'left', decide));
$('btn-right').addEventListener('click', () => state.card && throwCard(state.card, 'right', decide));

function enterDeck() {
  show('deck');
  if (!state.card || state.card.dataset.thrown) dealNext();
}

// ---------- match ----------
function showMatch(profile) {
  $('match-line').textContent = `${state.name || 'You'} and Sean like each other. What are the chances.`;
  const ph = $('match-photo');
  ph.replaceChildren();
  if (profile.photos[0]) {
    const img = el('img');
    img.alt = 'Sean';
    img.addEventListener('error', () => { ph.replaceChildren(); ph.textContent = 'S'; });
    img.src = profile.photos[0];
    ph.append(img);
  } else {
    ph.textContent = 'S';
  }
  $('opener').textContent = profile.opener;
  $('copy-status').textContent = '';
  show('match');
}

const messageLink = $('message-sean');
messageLink.href = INSTAGRAM_URL;
messageLink.addEventListener('click', () => {
  // The link itself opens Instagram; copying is a best effort alongside it.
  const text = $('opener').textContent;
  const status = $('copy-status');
  const fallback = () => { status.textContent = 'Press and hold the line above to copy it.'; };
  try {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text).then(
        () => { status.textContent = 'Copied. Paste it in his DMs.'; },
        fallback,
      );
    } else {
      fallback();
    }
  } catch { fallback(); }
});

$('keep-swiping').addEventListener('click', () => { dealNext(); show('deck'); });

// ---------- filters gag ----------
$('open-filters').addEventListener('click', () => show('filters'));
$('close-filters').addEventListener('click', () => show('deck'));

function snapBack(input, reset, note) {
  input.addEventListener('change', () => {
    setTimeout(() => {
      reset();
      $('filter-note').textContent = note;
    }, 500);
  });
}
const age = $('f-age'), dist = $('f-dist'), showMe = $('f-show');
age.addEventListener('input', () => { $('f-age-val').textContent = age.value; });
dist.addEventListener('input', () => { $('f-dist-val').textContent = `${dist.value} miles`; });
snapBack(age, () => { age.value = 40; $('f-age-val').textContent = "Sean's age"; }, 'Age reset to Sean.');
snapBack(dist, () => { dist.value = 50; $('f-dist-val').textContent = 'Wherever Sean is'; }, 'Distance reset to Sean.');
snapBack(showMe, () => { showMe.selectedIndex = 0; }, 'Showing you: Sean.');

// ---------- start ----------
if (store.get('sd_in') === '1') enterDeck();
else show('welcome');

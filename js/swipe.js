// Drag a card left or right. Calls onDecision("left" | "right") once the
// card has been thrown; springs back if released short of the threshold.
// Small movements are left alone so taps still reach the photo.
const TAP_SLOP = 8;
const THRESHOLD = 0.3;

export function attachSwipe(cardEl, onDecision) {
  let startX = 0, startY = 0, dx = 0, dragging = false, active = false, done = false;
  const like = cardEl.querySelector('.stamp.like');
  const nope = cardEl.querySelector('.stamp.nope');

  function paint() {
    cardEl.style.transform = `translateX(${dx}px) rotate(${dx / 22}deg)`;
    const strength = Math.min(1, Math.abs(dx) / (cardEl.offsetWidth * THRESHOLD));
    if (like) like.style.opacity = dx > 0 ? strength : 0;
    if (nope) nope.style.opacity = dx < 0 ? strength : 0;
  }

  function down(e) {
    if (done || (e.pointerType === 'mouse' && e.button !== 0)) return;
    active = true; dragging = false; dx = 0;
    startX = e.clientX; startY = e.clientY;
    cardEl.classList.remove('settle');
  }

  function move(e) {
    if (!active || done) return;
    const mx = e.clientX - startX, my = e.clientY - startY;
    if (!dragging) {
      if (Math.abs(mx) < TAP_SLOP) return;
      if (Math.abs(my) > Math.abs(mx)) { active = false; return; } // vertical scroll
      dragging = true;
      try { cardEl.setPointerCapture(e.pointerId); } catch {}
    }
    dx = mx;
    paint();
  }

  function up() {
    if (!active || done) return;
    active = false;
    if (!dragging) return;
    cardEl.dataset.dragged = '1'; // lets the click handler ignore this gesture
    setTimeout(() => delete cardEl.dataset.dragged, 0);
    if (Math.abs(dx) > cardEl.offsetWidth * THRESHOLD) {
      throwCard(cardEl, dx > 0 ? 'right' : 'left', onDecision);
      done = true;
    } else {
      dx = 0;
      cardEl.classList.add('settle');
      paint();
    }
    dragging = false;
  }

  cardEl.addEventListener('pointerdown', down);
  cardEl.addEventListener('pointermove', move);
  cardEl.addEventListener('pointerup', up);
  cardEl.addEventListener('pointercancel', up);
}

// Animate the card off screen, then report the decision. Used by the
// gesture above and by the X / heart buttons.
export function throwCard(cardEl, dir, onDecision) {
  if (cardEl.dataset.thrown) return;
  cardEl.dataset.thrown = '1';
  const sign = dir === 'right' ? 1 : -1;
  const stamp = cardEl.querySelector(dir === 'right' ? '.stamp.like' : '.stamp.nope');
  if (stamp) stamp.style.opacity = 1;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  cardEl.classList.add('fly');
  cardEl.style.transform = `translateX(${sign * 140}%) rotate(${sign * 18}deg)`;
  setTimeout(() => onDecision(dir), reduce ? 0 : 300);
}

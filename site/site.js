{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Trips drop-down and phone menu
  const drop = $('.drop'), dropBtn = drop && $('button', drop), nav = $('.nav'), menu = $('.menu');
  const setDrop = on => { drop.classList.toggle('open', on); dropBtn.setAttribute('aria-expanded', on); };
  const setMenu = on => { nav.classList.toggle('open', on); menu.setAttribute('aria-expanded', on); menu.textContent = on ? 'Close' : 'Menu'; };
  dropBtn.addEventListener('click', () => setDrop(!drop.classList.contains('open')));
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('click', e => { if (!drop.contains(e.target)) setDrop(false); if (!e.target.closest('.head')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (drop.classList.contains('open')) dropBtn.focus(); setDrop(false); setMenu(false); } });
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  // Season board
  const cal = $('.cal');
  if (cal) {
    const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const months = $$('.months button'), bars = $$('.bar'), title = $('#m-title'), text = $('#m-text'), link = $('#m-link');
    const say = m => {
      const on = bars.find(b => m >= +b.dataset.a && m <= +b.dataset.b), trip = on && on.dataset.trip;
      if (trip === 'bear') return [m === 9 ? 'Bear hunts start mid-month' : 'Bear hunts',
        'This is the trip we book now. Our bear hunts run from mid-September to the end of October.', 'See the bear hunt', 'bear.html'];
      if (trip === 'waterfowl') return [m === 1 ? 'Ducks until mid-month' : 'Ducks and geese',
        'We plan to run waterfowl hunts from November to mid-January. Leave your name and we will tell you when they open.', 'See the waterfowl trip', 'waterfowl.html'];
      if (trip === 'salmon') return [m === 4 ? 'Salmon trips start mid-month' : 'Salmon fishing',
        'We plan to run New Brunswick fly fishing trips from mid-April to the end of August. Leave your name and we will tell you when they open.', 'See the salmon trip', 'salmon.html'];
      return ['Nothing is running', 'This is a good month to ask about fall bear dates.', 'Ask about dates', 'contact.html'];
    };
    const pick = m => {
      months.forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === m));
      bars.forEach(b => b.classList.toggle('off', m < +b.dataset.a || m > +b.dataset.b));
      const [t, p, l, h] = say(m);
      title.textContent = names[m - 1] + ': ' + t[0].toLowerCase() + t.slice(1);
      text.innerHTML = p.replace(/mid-\w+/g, '<span class="nb">$&</span>'); link.textContent = l; link.href = h;
    };
    months.forEach((b, i) => b.addEventListener('click', () => pick(i + 1)));
    pick(9);
  }

  // Group total on the prices page
  const step = $('.step');
  if (step) {
    const [less, more] = $$('button', step), out = $('output', step), sum = $('#total'), each = +step.dataset.each, max = 4;
    let n = 2;
    const show = () => {
      out.textContent = n + (n === 1 ? ' person' : ' people');
      sum.textContent = '$' + (n * each).toLocaleString('en-CA');
      less.disabled = n === 1; more.disabled = n === max;
    };
    less.addEventListener('click', () => { n = Math.max(1, n - 1); show(); });
    more.addEventListener('click', () => { n = Math.min(max, n + 1); show(); });
    show();
  }

  // Booking calendar. The button stays if a host won't show other sites inside a page (the draft preview is one).
  const booking = $('.booking');
  if (booking) {
    const frame = document.createElement('iframe');
    frame.title = 'Calendar for booking a 30 minute call';
    document.addEventListener('securitypolicyviolation', e => {
      if (!/^(frame|child|default)-src/.test(e.effectiveDirective)) return;
      frame.remove(); booking.classList.remove('live');
    });
    booking.classList.add('live'); booking.append(frame);
    frame.src = booking.dataset.src;
  }

  // Inquiry form. While this is a draft it sends nothing and says so.
  const form = $('form');
  if (form) {
    const want = location.hash.slice(1), trip = $('#trip');
    if ([...trip.options].some(o => o.value === want)) trip.value = want;
    // Calls are for the bear hunt, so the trips that aren't open yet go straight to the form
    if (want === 'waterfowl' || want === 'salmon') addEventListener('load', () => $('#form').scrollIntoView());
    form.addEventListener('submit', e => {
      if (!document.documentElement.hasAttribute('data-draft')) return;
      e.preventDefault();
      const s = $('.sent'); s.hidden = false; s.focus();
    });
  }

  // Fade in blocks that start below the fold
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach(el => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pending'); io.observe(el); } });
}

/* on the home page the header is clear over the photo and turns solid on scroll */
if (document.querySelector('.hero')) {
  const set = () => document.body.classList.toggle('clear', scrollY < 12);
  addEventListener('scroll', set, { passive: true }); set();
}

/* phone booking bar waits until the top photo has scrolled away */
(() => {
  const top = document.querySelector('.hero,.trip-top');
  if (!top || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(([e]) => document.body.classList.toggle('at-hero', e.isIntersecting), { rootMargin: '-120px 0px 0px' }).observe(top);
})();

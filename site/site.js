{
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Phone menu
  const nav = $('.nav'), menu = $('.menu');
  const setMenu = on => { nav.classList.toggle('open', on); menu.setAttribute('aria-expanded', on); menu.textContent = on ? 'Close' : 'Menu'; };
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('click', e => { if (!e.target.closest('.head')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (nav.classList.contains('open')) menu.focus(); setMenu(false); } });
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  // Season board
  const cal = $('.cal');
  if (cal) {
    const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const months = $$('.months button'), bar = $('.bar'), title = $('#m-title'), text = $('#m-text'), link = $('#m-link');
    const pick = m => {
      const on = m >= +bar.dataset.a && m <= +bar.dataset.b;
      months.forEach((b, i) => b.setAttribute('aria-pressed', i + 1 === m));
      bar.classList.toggle('off', !on);
      title.textContent = names[m - 1] + ': ' + (!on ? 'no hunts' : m === 9 ? 'bear hunts start mid-month' : 'bear hunts');
      text.innerHTML = on ? 'Our hunts run from <span class="nb">mid-September</span> to the end of October.' : 'This is a good month to book for the fall.';
      link.textContent = on ? 'See the bear hunt' : 'Book now';
      link.href = on ? '/nova-scotia-black-bear-hunt' : '/contact';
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

  // Video: one big play button until it starts, then the browser's own controls
  const film = $('.film');
  if (film) {
    const video = $('video', film), play = $('button', film);
    play.hidden = false; video.controls = false;
    play.addEventListener('click', () => { video.play(); video.focus(); });
    video.addEventListener('play', () => { play.hidden = true; video.controls = true; });
  }

  // Booking calendar. The button stays if a host won't show other sites inside a page (the draft preview is one).
  const booking = $('.booking');
  if (booking) {
    const frame = document.createElement('iframe');
    frame.title = 'Calendar for booking a 30 minute meeting on Google Meet';
    document.addEventListener('securitypolicyviolation', e => {
      if (!/^(frame|child|default)-src/.test(e.effectiveDirective)) return;
      frame.remove(); booking.classList.remove('live');
    });
    booking.classList.add('live'); booking.append(frame);
    frame.src = booking.dataset.src;
  }

  // Copies the email address on the booking page
  const copy = $('#copy');
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(copy.dataset.copy); copy.textContent = 'Copied'; }
      catch { copy.textContent = copy.dataset.copy; }
      setTimeout(() => { copy.textContent = 'Copy the address'; }, 2500);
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

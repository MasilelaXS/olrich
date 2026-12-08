'use strict';
(() => {
  const schools = [...document.querySelectorAll('details.school')];
  schools.forEach(school => school.addEventListener('toggle', () => {
    if (school.open) schools.forEach(other => { if (other !== school) other.open = false; });
  }));
  const videos = Array.from(document.querySelectorAll('.background-video'));
  const button = document.querySelector('.motion-toggle');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = window.matchMedia('(max-width: 650px)');
  const directory = 'assets/videos/';
  const desktopOrder = ['campus-01', 'campus-02', 'campus-03', 'campus-04', 'campus-05'];
  const mobileOrder = ['campus-04', 'campus-05', 'campus-01', 'campus-02', 'campus-03'];
  const playlist = mobile.matches ? mobileOrder : desktopOrder;
  let current = 0, position = 0, paused = motion.matches, started = false, busy = false, version = 0;
  let pending = -1, blocked = false;
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
  if (videos.length !== 2 || !button) return;
  videos.forEach(video => {
    video.defaultMuted = true; video.muted = true; video.playsInline = true;
    video.loop = false; video.autoplay = false;
  });
  const updateButton = () => {
    button.setAttribute('aria-pressed', String(paused || blocked));
    document.documentElement.classList.toggle('motion-paused', paused);
    const label = paused || blocked ? 'Play background video' : 'Pause background video';
    button.textContent = label; button.title = label;
  };
  function prepare(video, index) {
    video.defaultMuted = true; video.muted = true; video.playsInline = true;
    const src = directory + playlist[index] + '.mp4';
    if (video.getAttribute('src') !== src || video.error) {
      video.src = src; video.preload = 'auto'; video.load();
    }
    video.muted = true;
  }
  function prefetch() {
    if (paused || !started || document.hidden || busy) return;
    const next = (position + 1) % playlist.length;
    if (pending !== next) { pending = next; prepare(videos[1 - current], next); }
  }
  async function begin() {
    if (paused || document.hidden || busy) return;
    busy = true;
    const token = ++version;
    const video = videos[current];
    if (!started || video.error) prepare(video, position);
    try {
      await video.play();
      if (token !== version) return;
      if (paused || document.hidden) { video.pause(); return; }
      started = true; blocked = false; video.classList.add('active'); updateButton();
    } catch { if (token === version && !document.hidden) { blocked = true; updateButton(); } }
    finally { if (token === version) busy = false; }
  }
  async function advance() {
    if (busy || paused || document.hidden) return;
    busy = true;
    const token = ++version, old = videos[current], next = videos[1 - current];
    const nextPosition = (position + 1) % playlist.length;
    prepare(next, nextPosition);
    try {
      await next.play();
      if (token !== version) return;
      if (paused || document.hidden) { next.pause(); return; }
      next.classList.add('active'); old.classList.remove('active'); old.pause();
      current = 1 - current; position = nextPosition; pending = -1; blocked = false; updateButton();
      // Release the outgoing clip after the fade. Avoid interrupting a reactivated element.
      window.setTimeout(() => { if (videos[current] !== old && pending === -1) { old.removeAttribute('src'); old.load(); } }, 1100);
    } catch { if (token === version && !document.hidden) { blocked = true; updateButton(); } }
    finally { if (token === version) busy = false; }
  }
  function stop() { ++version; busy = false; videos.forEach(video => video.pause()); }
  videos.forEach(video => {
    video.addEventListener('timeupdate', () => {
      if (video !== videos[current] || paused || busy) return;
      if (Number.isFinite(video.duration) && video.duration - video.currentTime <= 2.5) prefetch();
    });
    video.addEventListener('ended', () => { if (video === videos[current]) advance(); });
    video.addEventListener('error', () => { if (video === videos[current] && !busy) { blocked = true; started = false; stop(); updateButton(); } });
  });
  button.hidden = false; updateButton();
  button.addEventListener('click', () => {
    paused = !(paused || blocked); blocked = false; updateButton();
    if (paused) stop(); else if (videos[current].ended) advance(); else begin();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else if (!paused) { if (videos[current].ended) advance(); else begin(); }
  });
  function retry() {
    if (paused || busy || document.hidden) return;
    if (videos[current].ended) advance(); else if (videos[current].paused || !started) begin();
  }
  document.addEventListener('click', event => { if (blocked && event.target !== button) retry(); });
  document.addEventListener('keydown', event => { if (blocked && event.target !== button) retry(); });
  window.addEventListener('pageshow', retry);
  window.addEventListener('online', retry);
  const onMotionChange = event => {
    if (event.matches) { paused = true; stop(); updateButton(); }
    else { paused = false; blocked = false; updateButton(); retry(); }
  };
  if (motion.addEventListener) motion.addEventListener('change', onMotionChange);
  else if (motion.addListener) motion.addListener(onMotionChange);
  if (!paused) begin();
  else { stop(); videos[0].classList.remove('active'); videos[0].removeAttribute('src'); videos[0].load(); }
})();

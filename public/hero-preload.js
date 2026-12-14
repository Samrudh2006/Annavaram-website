// Picks the hero photograph this visit will actually show (the mood theme is
// chosen from the local date and hour) and preloads that one image, at the
// width the screen needs, before the stylesheet and the app arrive. Without
// this the preload can only be added once React has mounted, which is later
// than the browser wants to start fetching the largest image on the page.
//
// Kept as a separate file rather than an inline script because the site's
// Content-Security-Policy allows scripts from this origin only.
(function () {
  var base = '/Annavaram-website/';
  var script = document.currentScript;
  if (script && script.src) {
    base = script.src.replace(/hero-preload\.js.*$/, '');
  }
  var now = new Date();
  var month = now.getMonth();
  var day = now.getDate();
  var hour = now.getHours();

  // Same rules as src/lib/moodTheme.ts. Keep the two in step.
  var season =
    (month === 9 && day >= 15) || (month === 10 && day <= 25)
      ? 'kartikam'
      : month >= 2 && month <= 4
        ? 'summer'
        : month >= 5 && month <= 8
          ? 'monsoon'
          : 'winter';
  var phase = hour >= 5 && hour < 10 ? 'morning' : hour >= 10 && hour < 16 ? 'afternoon' : hour >= 16 && hour < 19 ? 'evening' : 'night';

  var hero = null;
  if (season === 'monsoon') hero = 'monsoon';
  else if (season === 'winter') hero = 'winter';
  else if (season === 'kartikam') hero = 'evening';
  else if (phase === 'morning') hero = 'morning';
  else if (phase === 'evening' || phase === 'night') hero = 'evening';

  var href = hero ? base + 'images/hero/hero-' + hero + '.webp' : base + 'images/temple/hero-gopuram.webp';
  var set = hero
    ? base + 'images/hero/hero-' + hero + '-800.webp 800w, ' + base + 'images/hero/hero-' + hero + '-1200.webp 1200w, ' + href + ' 1280w'
    : base + 'images/temple/hero-gopuram-800.webp 800w, ' + href + ' 1280w';

  // A prerendered copy of this page may already carry a preload for the mood
  // that was current when it was built. Drop it and preload the right one.
  var existing = document.head.querySelectorAll('link[data-hero-preload]');
  for (var i = 0; i < existing.length; i++) existing[i].parentNode.removeChild(existing[i]);

  var link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.setAttribute('fetchpriority', 'high');
  link.setAttribute('imagesrcset', set);
  link.setAttribute('imagesizes', '100vw');
  link.href = href;
  link.setAttribute('data-hero-preload', '');
  document.head.appendChild(link);
})();

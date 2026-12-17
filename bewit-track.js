/* Měření kliknutí na odkazy do BEWIT (Umami). Odkazy, které už mají data-umami-event, se nezapočítají dvakrát. */
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a || a.hasAttribute('data-umami-event')) return;
  var url;
  try { url = new URL(a.href, location.href); } catch (err) { return; }
  var host = url.hostname;
  var name = null;
  if (host === 'bewit.love' || host.endsWith('.bewit.love')) name = 'bewit-produkt';
  else if (host === 'mybewit.com' || host.endsWith('.mybewit.com')) name = 'bewit-registrace';
  if (!name || !window.umami || typeof window.umami.track !== 'function') return;
  window.umami.track(name, { stranka: location.pathname, odkaz: url.pathname });
}, true);

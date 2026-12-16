// Picks the page language. Loaded in <head>, after the hreflang links.
// An explicit choice (?lang=, set by the switcher) is saved on the device;
// otherwise the browser language decides. Only English pages redirect, so a
// shared French link always opens in French and redirects cannot loop.
(function () {
    var KEY = 'leapflow-lang';
    var url = new URL(location.href);
    var choice = url.searchParams.get('lang');

    if (choice === 'en' || choice === 'fr') {
        try { localStorage.setItem(KEY, choice); } catch (e) { /* storage blocked */ }
        url.searchParams.delete('lang');
        history.replaceState(null, '', url.pathname + url.search + url.hash);
    } else {
        try { choice = localStorage.getItem(KEY); } catch (e) { choice = null; }
        if (choice !== 'en' && choice !== 'fr') {
            var match = (navigator.languages || [navigator.language || 'en']).find(function (tag) {
                return /^(en|fr)\b/i.test(tag);
            });
            choice = match ? match.slice(0, 2).toLowerCase() : 'en';
        }
    }

    var french = document.querySelector('link[hreflang="fr-CA"]');
    if (choice === 'fr' && document.documentElement.lang === 'en' && french) {
        location.replace(new URL(french.href).pathname + url.search + url.hash);
    }
})();

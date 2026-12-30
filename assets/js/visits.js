/* Visitor statistics with GoatCounter (no cookies). Setup steps are in README.md. */
(function () {
  var SITE_CODE = '';       // your GoatCounter site code; empty = statistics off
  var SHOW_TOTAL = false;   // true = also show the total number of visits in the footer

  if (!SITE_CODE) return;
  var base = 'https://' + SITE_CODE + '.goatcounter.com';

  // Record this page view
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', base + '/count');
  document.body.appendChild(s);

  // Optional public total; the footer stays unchanged if it cannot be loaded
  if (SHOW_TOTAL) {
    fetch(base + '/counter/TOTAL.json')
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        document.querySelector('footer').appendChild(document.createTextNode(' \u00b7 ' + d.count + ' visits'));
      })
      .catch(function () {});
  }
})();

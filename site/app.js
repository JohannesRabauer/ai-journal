// The sky behind the page follows the local time of day, as in the app itself. Decoration only.
// No network, no storage, no tracking.
(function () {
  var h = new Date().getHours();
  var part = h < 5 ? 'night' : h < 11 ? 'morning' : h < 17 ? 'day' : h < 22 ? 'evening' : 'night';
  document.documentElement.setAttribute('data-daypart', part);
})();

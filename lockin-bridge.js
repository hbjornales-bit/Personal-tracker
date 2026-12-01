/* Lock In bridge: add this to your research site, then change LOCKIN_ORIGIN. */
(function () {
  var LOCKIN_ORIGIN = 'https://YOUR-LOCKIN-APP.vercel.app'; // <- your Lock In site, no trailing slash
  function send(msg) {
    if (window.parent && window.parent !== window) window.parent.postMessage(msg, LOCKIN_ORIGIN);
  }
  window.lockinSync = {
    // call when you save an insight:  lockinSync.insight('Title', 'What I learned')
    insight: function (title, text) { send({ type: 'lockin:insight', title: String(title || ''), text: String(text || '') }); },
    // call when you finish studying:  lockinSync.study(25)
    study: function (minutes) { send({ type: 'lockin:study', minutes: Number(minutes) || 0 }); }
  };
  // optional: define window.onLockinState = function (s) { ... } to receive
  // { streak, habitsPct, insightsToday, studyMinutes } from Lock In
  window.addEventListener('message', function (e) {
    if (e.origin !== LOCKIN_ORIGIN) return;
    var m = e.data;
    if (m && m.type === 'lockin:state' && typeof window.onLockinState === 'function') window.onLockinState(m);
  });
})();

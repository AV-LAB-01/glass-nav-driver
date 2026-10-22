/**
 * Glass NAV DRIVER — pure navigation math helpers (V3+).
 *
 * Mirrors the V3 inline formatter/haversine logic so it is unit-testable with
 * `node --test`. No DOM, no geolocation, no third-party APIs (Nominatim/OSRM
 * stay in the DOM layer). Browser exposes window.NavUtils (UMD); Node uses
 * module.exports. 600x600 HUD — not medical / not legal navigation advice.
 */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NavUtils = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var EARTH_R = 6371000; // meters (matches V3 inline haversine)

  // Mirrors V3 inline formatETA().
  function formatEta(seconds) {
    seconds = Number(seconds) || 0;
    if (seconds < 60) return '<1 min';
    var m = Math.round(seconds / 60);
    if (m < 60) return m + ' min';
    return Math.floor(m / 60) + 'h ' + (m % 60) + 'm';
  }

  // Mirrors V3 inline speed formatting (metric -> m/s*3.6, imperial -> *2.237).
  function formatSpeed(mps, units) {
    var v = Number(mps) || 0;
    return units === 'metric' ? Math.round(v * 3.6) : Math.round(v * 2.237);
  }

  // Mirrors V3 inline route-progress width formula (clamped 0..100, no round).
  function routeProgressPct(traveled, total) {
    total = Number(total);
    traveled = Number(traveled);
    if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(traveled)) return 0;
    return Math.min(100, Math.max(0, traveled / total * 100));
  }

  // Mirrors V3 inline haversine() (earth radius 6371000m, km output via /1000).
  function haversine(lat1, lon1, lat2, lon2) {
    var dLat = (Number(lat2) - Number(lat1)) * Math.PI / 180;
    var dLon = (Number(lon2) - Number(lon1)) * Math.PI / 180;
    var a = Math.sin(dLat / 2) ** 2 +
      Math.cos(Number(lat1) * Math.PI / 180) * Math.cos(Number(lat2) * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;
    return EARTH_R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  return {
    EARTH_R: EARTH_R,
    formatEta: formatEta,
    formatSpeed: formatSpeed,
    routeProgressPct: routeProgressPct,
    haversine: haversine
  };
});

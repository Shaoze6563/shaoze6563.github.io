// Keep links to the previous single-page layout working.
const legacySections = new Map([
  ['#research', 'research.html'],
  ['#research-title', 'research.html'],
  ['#publications', 'publications.html'],
  ['#publications-title', 'publications.html'],
  ['#cv', 'cv.html'],
  ['#cv-title', 'cv.html'],
  ['#news-title', 'research.html#news'],
  ['#paper-cristal', 'publications.html#paper-cristal'],
  ['#paper-pairs', 'publications.html#paper-pairs'],
  ['#paper-cosmos', 'publications.html#paper-cosmos'],
]);

function openLegacySection() {
  const destination = legacySections.get(location.hash);
  if (destination) location.replace(destination);
}

openLegacySection();
window.addEventListener('hashchange', openLegacySection);

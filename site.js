const topbar = document.querySelector('.topbar');
const sectionLinks = Array.from(topbar.querySelectorAll('.navigation a[href^="#"]'));
const sections = sectionLinks.map((link) => document.getElementById(link.hash.slice(1)));
let currentLink = sectionLinks[0];
let framePending = false;

function updateNavigation() {
  framePending = false;
  const readingLine = topbar.getBoundingClientRect().bottom + 24;
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let currentIndex = 0;

  for (const [index, section] of sections.entries()) {
    if (section.getBoundingClientRect().top <= readingLine) currentIndex = index;
  }

  const nextLink = atBottom ? sectionLinks.at(-1) : sectionLinks[currentIndex];
  if (nextLink === currentLink) return;

  currentLink.removeAttribute('aria-current');
  nextLink.setAttribute('aria-current', 'location');
  currentLink = nextLink;
}

function scheduleNavigationUpdate() {
  if (framePending) return;
  framePending = true;
  requestAnimationFrame(updateNavigation);
}

window.addEventListener('scroll', scheduleNavigationUpdate, { passive: true });
window.addEventListener('resize', scheduleNavigationUpdate);
window.addEventListener('hashchange', scheduleNavigationUpdate);
window.addEventListener('pageshow', scheduleNavigationUpdate);
scheduleNavigationUpdate();

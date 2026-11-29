const sections = Array.from(document.querySelectorAll('[data-route]'));
const navigationLinks = Array.from(document.querySelectorAll('[data-route-link]'));
const routes = new Set(sections.map((section) => section.dataset.route));
const BASE_TITLE = document.title;
let firstRender = true;

function renderRoute() {
  const requestedRoute = window.location.hash.slice(1);
  const activeRoute = routes.has(requestedRoute) ? requestedRoute : 'workbench';

  if (requestedRoute !== activeRoute) {
    window.history.replaceState(null, '', `#${activeRoute}`);
  }

  for (const section of sections) {
    section.hidden = section.dataset.route !== activeRoute;
  }

  for (const link of navigationLinks) {
    if (link.getAttribute('href') === `#${activeRoute}`) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  }

  const activeSection = sections.find((section) => section.dataset.route === activeRoute);
  const activeLink = navigationLinks.find((link) => link.getAttribute('href') === `#${activeRoute}`);
  document.title = `${activeLink ? activeLink.textContent.trim() : activeRoute} · ${BASE_TITLE}`;

  if (!firstRender) {
    const heading = activeSection.querySelector('h1');
    if (heading) heading.focus();
  }
  firstRender = false;
}

window.addEventListener('hashchange', renderRoute);
renderRoute();

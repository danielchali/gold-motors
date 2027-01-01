document.documentElement.classList.add('js');

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const navigation = document.querySelector('#site-navigation');
const toggle = document.querySelector('.nav-toggle');
const backdrop = document.querySelector('.nav-backdrop');
const mobileViewport = window.matchMedia('(max-width: 700px)');

if (navigation && toggle && backdrop) {
  const links = [...navigation.querySelectorAll('a[href]')];

  function setMenuOpen(open, focus = 'none') {
    const shouldOpen = mobileViewport.matches && open;
    navigation.classList.toggle('is-open', shouldOpen);
    navigation.inert = mobileViewport.matches && !shouldOpen;
    if (mobileViewport.matches) {
      navigation.setAttribute('aria-hidden', String(!shouldOpen));
    } else {
      navigation.removeAttribute('aria-hidden');
    }
    toggle.setAttribute('aria-expanded', String(shouldOpen));
    toggle.setAttribute('aria-label', shouldOpen ? 'Close navigation menu' : 'Open navigation menu');
    toggle.textContent = shouldOpen ? 'Close' : 'Menu';
    backdrop.hidden = !shouldOpen;
    document.body.classList.toggle('nav-open', shouldOpen);

    if (focus === 'first' && shouldOpen) links[0]?.focus({ preventScroll: true });
    if (focus === 'toggle' && mobileViewport.matches) toggle.focus({ preventScroll: true });
  }

  function syncViewportMode() {
    toggle.hidden = !mobileViewport.matches;
    setMenuOpen(false);
  }

  toggle.addEventListener('click', () => {
    const currentlyOpen = toggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!currentlyOpen, currentlyOpen ? 'none' : 'first');
  });

  backdrop.addEventListener('click', () => setMenuOpen(false, 'toggle'));
  navigation.addEventListener('click', event => {
    if (event.target.closest('a[href]')) setMenuOpen(false);
  });

  document.addEventListener('keydown', event => {
    if (!navigation.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      setMenuOpen(false, 'toggle');
      return;
    }

    if (event.key === 'Tab' && links.length) {
      const first = links[0];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  syncViewportMode();
  if (mobileViewport.addEventListener) mobileViewport.addEventListener('change', syncViewportMode);
  else mobileViewport.addListener(syncViewportMode);
}

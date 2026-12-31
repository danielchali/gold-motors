const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

// Add the verified business WhatsApp number here in international format,
// without +, spaces or punctuation (example format: 26097XXXXXXX).
// The floating WhatsApp action stays hidden until the number is confirmed.
const whatsappNumber = '260976580203';
const whatsappButton = document.querySelector('#whatsapp-float');
if (whatsappButton && /^\d{10,15}$/.test(whatsappNumber)) {
  const message = encodeURIComponent('Hello Gold Motors, I would like to enquire about your vehicles.');
  whatsappButton.href = `https://wa.me/${whatsappNumber}?text=${message}`;
  whatsappButton.hidden = false;
}

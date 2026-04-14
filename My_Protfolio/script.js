const navToggle = document.querySelector('.nav-toggle');
const navbar = document.querySelector('.navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section');
const form = document.querySelector('.contact-form');

navToggle?.addEventListener('click', () => {
  navbar.classList.toggle('navbar-open');
  navToggle.classList.toggle('open');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (navbar.classList.contains('navbar-open')) {
      navbar.classList.remove('navbar-open');
      navToggle.classList.remove('open');
    }
  });
});

const observerOptions = {
  threshold: 0.18,
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

const revealElements = document.querySelectorAll('.reveal');
revealElements.forEach((element) => revealObserver.observe(element));

const updateActiveNav = () => {
  const scrollPos = window.scrollY + window.innerHeight / 3;
  sections.forEach((section) => {
    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollPos >= top && scrollPos < bottom) {
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
};

window.addEventListener('scroll', updateActiveNav);
window.addEventListener('resize', updateActiveNav);
updateActiveNav();

form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const button = form.querySelector('button');
  if (button) {
    button.textContent = 'Message Sent';
    setTimeout(() => {
      button.textContent = 'Send Message';
    }, 1800);
  }
  form.reset();
});

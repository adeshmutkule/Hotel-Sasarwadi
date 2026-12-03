const homeHero = document.querySelector('.page-index .hero');
const homeCredit = homeHero?.querySelector('.hero-credit');

if (homeHero && homeCredit) {
  const slides = [
    {
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mutton%20thali%20with%20red%2C%20white%20curry%20-%20Our%20home%20at%20Pune%20-%20Maharashtra%20-IMG%206923.jpg?width=1200',
      credit: 'https://commons.wikimedia.org/wiki/File:Mutton%20thali%20with%20red%2C%20white%20curry%20-%20Our%20home%20at%20Pune%20-%20Maharashtra%20-IMG%206923.jpg'
    },
    {
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mutton%20curry-%20Nagpur-maharashtra-005.jpg?width=1200',
      credit: 'https://commons.wikimedia.org/wiki/File:Mutton%20curry-%20Nagpur-maharashtra-005.jpg'
    },
    {
      image: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mutton%20Curry%20with%20Roti.jpg?width=1200',
      credit: 'https://commons.wikimedia.org/wiki/File:Mutton%20Curry%20with%20Roti.jpg'
    }
  ];
  let currentSlide = 0;
  let firstSlide = true;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    const image = `url("${slides[currentSlide].image}")`;

    if (firstSlide) {
      homeHero.style.setProperty('--hero', image);
      firstSlide = false;
    } else {
      homeHero.style.setProperty('--hero-next', image);
      homeHero.classList.add('home-slide-fade');
    }

    homeCredit.href = slides[currentSlide].credit;
  }

  homeHero.addEventListener('transitionend', event => {
    if (event.target !== homeHero || event.propertyName !== 'opacity' ||
        !homeHero.classList.contains('home-slide-fade')) return;
    homeHero.style.setProperty('--hero', `url("${slides[currentSlide].image}")`);
    homeHero.classList.remove('home-slide-fade');
  });

  showSlide(0);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let timer;
  function syncSlideshow() {
    clearInterval(timer);
    if (!motion.matches && !document.hidden) timer = setInterval(() => showSlide(currentSlide + 1), 8000);
  }
  motion.addEventListener('change', syncSlideshow);
  document.addEventListener('visibilitychange', syncSlideshow);
  syncSlideshow();
}

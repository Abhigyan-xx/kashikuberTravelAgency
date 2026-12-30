/* ============================================================
   Shri Kuber Travel Agency — shared script
   Edit CONFIG (phone number!) and DATA (prices, text, photos) below.
   ============================================================ */

const CONFIG = {
  name: 'Shri kashi Kuber Travel Agency',
  whatsapp: '6392986404',          // <-- country code + number, digits only
  phoneDisplay: '6392986404',
  email: 'kuberkashi2001@gmail.com',
  city: 'Varanasi, Uttar Pradesh',
  address: ' Kuber Complex, Rathyatra Crossing, Jahumandi, Varanasi, Uttar Pradesh 221010',
  hours: 'Open daily, 6:00 AM – 10:00 PM'
};

/* Static prices for non-package items. Package prices are intentionally not
   stored or displayed; customers receive a quote when they call or WhatsApp.
   img = path of the card photo, e.g. 'assets/img/packages/packages1.jpg' */
const DATA = {
  packages: [
    { id: 'kashi-darshan', title: 'Kashi Darshan 2N/3D', img: 'assets/img/packages/packages1.jpg',
      tag: 'Most Popular', qty: 'Number of travellers',
      desc: 'Kashi Vishwanath, Ganga Aarti, Sankat Mochan, Sarnath and a sunrise boat ride.',
      points: ['Hotel stay (2 nights)', 'Breakfast included', 'AC car for sightseeing'] },
    { id: 'ganga-aarti-day', title: 'Ganga Aarti & Ghat Day Tour', img: 'assets/img/packages/gangaartipackage2.jpg',
      tag: '1 Day', qty: 'Number of travellers',
      desc: 'Walk the ghats, temple visits and the evening Ganga Aarti at Dashashwamedh.',
      points: ['Local guide', 'Boat ride included', 'Pick up & drop in city'] },
    { id: 'ayodhya-prayagraj', title: 'Varanasi – Ayodhya – Prayagraj', img: 'assets/img/packages/packages4.jpg',
      tag: '3N/4D', qty: 'Number of travellers',
      desc: 'Covering Ram Janmabhoomi, Hanuman Garh with Triveni Sangam.',
      points: ['3 nights hotel', 'Private AC car', 'Breakfast & driver included'] },
    { id: 'sarnath-bodhgaya', title: 'Sarnath & Bodh Gaya Buddhist Trail', img: 'assets/img/packages/packages44.jpg',
      tag: '2N/3D', qty: 'Number of travellers',
      desc: 'Sarnath, Mahabodhi Temple and Gaya.',
      points: ['2 nights hotel', 'AC car', 'Guide at Sarnath'] },
    { id: 'family-holiday', title: 'Family Holiday Package', img: 'assets/img/packages/packagekids.jpg',
      tag: 'Family', qty: 'Number of families',
      desc: 'Relaxed 3N/4D with Varanasi, Sarnath and a day of leisure. Kid-friendly pace.',
      points: ['Family room stay', 'All transfers', 'Breakfast included'] },
    { id: 'honeymoon', title: 'Couple Special', img: 'assets/img/packages/packagesCouple.jpg',
      tag: 'Couples', qty: 'Number of couples',
      desc: 'Sunset boat, dinner on the ghats and a private Ac-driven car.',
      points: ['Premium hotel', 'Private boat ride', 'Decorated room'] }
  ],

  cars: [
    { id: 'dzire', title: 'Swift Dzire (Sedan)', img: 'assets/img/cars/cars1.jpg', price: 2200, unit: 'per day · 80 km', qty: 'Number of days',
      tag: '4 Seater',
      desc: 'Comfortable AC sedan for city sightseeing and short trips.',
      points: ['AC', 'Driver included', 'Extra km ₹12'] },
    { id: 'wagonr', title: 'WagonR / Celerio (Hatchback)', img: 'assets/img/cars/cars2.jpg', price: 1800, unit: 'per day · 80 km', qty: 'Number of days',
      tag: '4 Seater',
      desc: 'Budget-friendly choice for small groups in the city.',
      points: ['AC', 'Driver included', 'Extra km ₹10'] },
    { id: 'ertiga', title: 'Maruti Ertiga', img: 'assets/img/cars/cars3.jpg', price: 3000, unit: 'per day · 80 km', qty: 'Number of days',
      tag: '6 Seater',
      desc: 'Spacious 6-seater for families with luggage.',
      points: ['AC', 'Driver included', 'Extra km ₹14'] },
    { id: 'innova', title: 'Toyota Innova Crysta', img: 'assets/img/cars/cars4.jpg', price: 3800, unit: 'per day · 80 km', qty: 'Number of days',
      tag: '7 Seater',
      desc: 'Premium comfort for long routes and VIP pickups.',
      points: ['Premium AC', 'Driver included', 'Extra km ₹18'] },
    { id: 'tempo', title: 'Tempo Traveller (12 Seater)', img: 'assets/img/cars/cars5.jpg', price: 5500, unit: 'per day · 80 km', qty: 'Number of days',
      tag: '12 Seater',
      desc: 'Perfect for group tours, pilgrimages and wedding guests.',
      points: ['Push-back seats', 'Driver included', 'Extra km ₹22'] },
    { id: 'airport-drop', title: 'Airport Transfer (Babatpur)', img: 'assets/img/cars/cars6.jpg', price: 900, unit: 'one way', qty: 'Number of trips',
      tag: 'Transfer',
      desc: 'Fixed-rate sedan transfer between Varanasi airport and your hotel.',
      points: ['AC sedan', 'Flight tracking', 'No hidden charges'] }
  ],

  scooters: [
    { id: 'access-scooter', title: 'Access Scooter', img: 'assets/img/scooters/access-scooter.jpg', alt: 'White Access scooter', price: 450, unit: 'per day', qty: 'Number of days',
      tag: 'Easy to ride',
      desc: 'A comfortable scooter for exploring Varanasi at your own pace.',
      points: ['Helmet included', 'Petrol extra', 'ID proof required'] },
    { id: 'nitro-scooter', title: 'Nitro Scooter', img: 'assets/img/scooters/nitro-scooter.jpg', alt: 'Red and black Nitro scooter', unit: 'per day', qty: 'Number of days',
      tag: 'Sporty ride',
      desc: 'A sporty scooter option for getting around the city.',
      points: ['Helmet included', 'Petrol extra', 'ID proof required'] },
    { id: 'tvs-scooter', title: 'TVS Scooter', img: 'assets/img/scooters/tvs-scooter.jpg', alt: 'Purple TVS scooter', price: 450, unit: 'per day', qty: 'Number of days',
      tag: 'Smooth ride',
      desc: 'A smooth and comfortable ride for local sightseeing.',
      points: ['Helmet included', 'Petrol extra', 'ID proof required'] },
    { id: 'activa-scooter', title: 'Activa Scooter', img: 'assets/img/scooters/activa-scooter.jpg', alt: 'Golden Activa scooter', price: 400, unit: 'per day', qty: 'Number of days',
      tag: 'Popular choice',
      desc: 'An easy-to-ride scooter for exploring Varanasi’s lanes.',
      points: ['Helmet included', 'Petrol extra', 'ID proof required'] }
  ],

  services: [
    { id: 'boat-ride', title: 'Ganga Boat Ride', img: 'assets/img/services/boatRide.jpg', price: 500, unit: 'per person (shared)', qty: 'Number of persons',
      tag: 'River experiences', icon: '🚤', cta: 'Plan a boat ride',
      desc: 'See Varanasi’s ghats and evening Ganga Aarti from the river. Choose a shared ride or ask about a private boat.',
      points: ['Shared and private options', 'Life jackets provided', 'Evening Aarti rides'] },
    { id: 'railway-pickup', title: 'Varanasi Railway Station Pickup', img: 'assets/img/services/stationsjn.jpg', price: 600, unit: 'per trip', qty: 'Number of trips',
      tag: 'Easy arrivals', icon: '🚉', cta: 'Arrange a pickup',
      desc: 'Start your visit smoothly with an AC car pickup or drop from Varanasi Junction, Kashi, or Banaras station.',
      points: ['Train-time tracking', 'AC sedan', 'Luggage assistance'] },
    { id: 'pre-wedding', title: 'Pre-Wedding Photoshoot', img: 'assets/img/services/prewedding.jpg', price: 15000, unit: 'per shoot', qty: 'Number of shoots',
      tag: 'Made for your moments', icon: '📸', cta: 'Plan your shoot',
      desc: 'Capture your story with a cinematic photo and video shoot at Varanasi’s ghats and heritage locations.',
      points: ['Photographer and videographer', '60+ edited photos', 'Outfit change support'] },
    { id: 'hotel-booking', title: 'Hotels Near Varanasi Ghats', img: 'assets/img/services/hotelservice.jpg', price: 1200, unit: 'per night (from)', qty: 'Number of nights',
      tag: 'Stays for every budget', icon: '🏨', cta: 'Find a stay',
      desc: 'Find verified hotels and guest houses near the ghats and Kashi Vishwanath, from budget stays to premium rooms.',
      points: ['Verified stays', 'Ghat-view rooms available', 'Free cancellation on select stays'] }
  ]
};


/* If a photo is not found, tries .jpeg .webp .png, then hides it (card keeps its soft colour background) */
function imgFallback(el) {
  const exts = ['jpg', 'jpeg', 'webp', 'png'];
  const n = +(el.dataset.try || 0) + 1;
  if (n >= exts.length) { el.remove(); return; }
  el.dataset.try = n;
  el.src = el.src.replace(/\.[a-z]+$/i, '.' + exts[n]);
}

const TYPE_LABEL = { packages: 'Tour Package', cars: 'Car Rental', scooters: 'Scooter Rental', services: 'Service' };
const GRADS = { packages: 'from-saffron-100 to-sage-100', cars: 'from-sage-100 to-sand', scooters: 'from-sand to-saffron-100', services: 'from-sage-200 to-cream' };

const inr = n => '₹' + Number(n).toLocaleString('en-IN');
const waLink = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------------- Header / Footer ---------------- */
const GUEST_SLIDES = [
  {
    image: 'assets/img/guest-moments/guest-stay.jpg',
    alt: 'Guests sharing a moment during their visit',
    title: 'Welcoming stays',
    caption: 'A warm group moment during a Varanasi visit.'
  },
  {
    image: 'assets/img/guest-moments/group-stay.jpg',
    alt: 'A group of guests together at their accommodation',
    title: 'Group memories',
    caption: 'Travel is better when shared with family and friends.'
  },
  {
    image: 'assets/img/guest-moments/group-outing.jpg',
    alt: 'A group visiting a temple together',
    title: 'Temple visits',
    caption: 'A shared moment during a group temple visit.'
  },
  {
    image: 'assets/img/guest-moments/guided-visit.jpg',
    alt: 'Guests gathered together during a temple visit',
    title: 'Local experiences',
    caption: 'Guests exploring a sacred landmark together.'
  }
];

const NAV = [
  ['#/', 'Home', 'home'],
  ['#/packages', 'Our Packages', 'packages'],
  ['#/rent-car', 'Rent Car', 'rent-car'],
  ['#/rent-scooter', 'Rent Scooter', 'rent-scooter'],
  ['#/tourGuide', 'Tour Guide', 'tourGuide'],
  ['#/saree-shop', 'Saree Shop', 'saree-shop'],
  ['#/services', 'Our Services', 'services'],
  ['#/contact', 'Contact Us', 'contact']
];
const TITLES = {
  'home': 'Varanasi Tours, Boat Rides & Travel | Shri Kashi Kuber',
  'packages': 'Varanasi Tour Packages | Shri Kashi Kuber Travel Agency',
  'rent-car': 'Car Rental in Varanasi | Shri Kashi Kuber Travel Agency',
  'rent-scooter': 'Scooter Rental in Varanasi | Shri Kashi Kuber Travel Agency',
  'tourGuide': 'Tour Guide in Varanasi | Shri Kashi Kuber Travel Agency',
  'saree-shop': 'Our Saree Shop | Sanorita Sarees by Parul, Varanasi',
  'services': 'Boat Rides, Station Pickup & Hotels in Varanasi | Shri Kashi Kuber',
  'contact': 'Contact Us | Shri Kuber Travel Agency'
};
const META_DESCRIPTIONS = {
  'home': 'Plan your Varanasi visit with Shri Kashi Kuber Travel Agency. Explore local tour packages, Ganga boat rides, station pickups, car and scooter rentals, and hotel stays.',
  'packages': 'Explore Varanasi and nearby destinations with local tour packages from Shri Kashi Kuber Travel Agency. Call for a personalised package quote.',
  'rent-car': 'Book an AC car with a local driver for Varanasi sightseeing, airport transfers, and outstation trips with Shri Kashi Kuber Travel Agency.',
  'rent-scooter': 'Explore Varanasi at your own pace with a scooter rental from Shri Kashi Kuber Travel Agency. Helmet included; contact us for availability.',
  'tourGuide': 'Explore the old city of Varanasi and sights across the city with a local tour guide from Shri Kashi Kuber Travel Agency.',
  'saree-shop': 'Visit Sanorita Sarees by Parul at Kuber Complex, Rathyatra Crossing, Varanasi. Explore the saree collection and read Google reviews.',
  'services': 'Arrange a Ganga boat ride, Varanasi railway station pickup, pre-wedding photoshoot, or a hotel near the ghats with our local team.',
  'contact': 'Contact Shri Kashi Kuber Travel Agency in Varanasi to plan a tour, arrange transport, book a boat ride, or find a hotel.'
};
const NAV_ACTIVE = ['text-terra'];
const NAV_IDLE = ['text-ink/80', 'hover:text-terra'];

function renderHeader() {
  const el = document.getElementById('site-header');
  if (!el) return;
  const link = (h, t, k, extra = '') =>
    `<a href="${h}" data-nav="${k}" class="${extra} px-3 py-2 text-sm font-medium transition text-ink/80 hover:text-terra">${t}</a>`;
  el.innerHTML = `
  <header class="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-sand">
    <div class="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
      <a href="#/" class="flex items-center gap-2">
        <span class="w-9 h-9 rounded-full bg-terra text-white grid place-items-center font-display font-bold">K</span>
        <span class="font-display font-bold text-sage-900 text-lg leading-none">Shri  Kashi Kuber<span class="block text-[10px] tracking-[.25em] font-sans font-medium text-sage-600">TRAVEL AGENCY</span></span>
      </a>
      <nav class="hidden lg:flex items-center gap-1">${NAV.map(n => link(...n)).join('')}</nav>
      <div class="flex items-center gap-2">
        <a href="${waLink('Namaste! I would like to know more about your travel services.')}" target="_blank" rel="noopener"
           class="hidden sm:inline-flex items-center gap-2 bg-terra hover:bg-terra-dark text-white text-sm font-semibold px-5 py-2.5 transition">Plan on WhatsApp ↗</a>
        <button id="menu-btn" aria-label="Menu" class="lg:hidden w-10 h-10 rounded-full bg-sage-100 text-sage-700 grid place-items-center text-xl">☰</button>
      </div>
    </div>
    <nav id="mobile-menu" class="hidden lg:hidden border-t border-sand bg-cream px-4 py-3 grid gap-1">${NAV.map(n => link(...n, 'block')).join('')}</nav>
  </header>`;
  document.getElementById('menu-btn').onclick = () => document.getElementById('mobile-menu').classList.toggle('hidden');
}

function renderFooter() {
  const el = document.getElementById('site-footer');
  if (!el) return;
  el.innerHTML = `
  <section class="border-y border-sand bg-gradient-to-b from-cream to-sage-50" data-guest-carousel aria-label="Guest moments photo carousel">
    <div class="max-w-6xl mx-auto px-4 py-14 md:py-20">
      <div class="mb-7 text-center">
        <p class="text-sm font-semibold uppercase tracking-[.18em] text-terra">Real photos, lasting memories</p>
        <h2 class="mt-2 font-display text-3xl md:text-4xl text-sage-900">Guest Moments</h2>
        <p class="mx-auto mt-3 max-w-xl text-sm leading-6 text-ink/70">A few moments from the stays, group outings, and visits our guests share with us.</p>
      </div>
      <div class="grid overflow-hidden rounded-[2rem] border border-sand bg-white shadow-soft md:grid-cols-[1.15fr_.85fr]">
        <div class="relative aspect-[4/3] bg-sand md:aspect-auto md:min-h-[25rem]">
          <img data-guest-image src="${GUEST_SLIDES[0].image}" alt="${GUEST_SLIDES[0].alt}" class="absolute inset-0 h-full w-full object-cover transition-opacity duration-500" fetchpriority="low">
        </div>
        <div class="flex flex-col justify-center p-6 md:p-10">
          <p class="text-sm font-semibold text-saffron-700">A glimpse of the journey</p>
          <h3 data-guest-title class="mt-3 font-display text-3xl text-sage-900">${GUEST_SLIDES[0].title}</h3>
          <p data-guest-caption aria-live="off" class="mt-3 min-h-12 leading-7 text-ink/70">${GUEST_SLIDES[0].caption}</p>
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <button type="button" data-guest-prev aria-label="Previous guest photo" class="grid h-11 w-11 place-items-center rounded-full border border-sand text-sage-800 transition hover:bg-sage-50">←</button>
            <button type="button" data-guest-next aria-label="Next guest photo" class="grid h-11 w-11 place-items-center rounded-full border border-sand text-sage-800 transition hover:bg-sage-50">→</button>
            <button type="button" data-guest-toggle aria-label="Pause automatic photo rotation" class="ml-auto rounded-full bg-sage-50 px-4 py-2 text-sm font-semibold text-sage-800 transition hover:bg-sage-100">Pause</button>
          </div>
          <div data-guest-dots role="group" aria-label="Choose a guest photo" class="mt-5 flex items-center gap-2"></div>
          <a data-wa="Namaste Shri Kashi Kuber Travel Agency! I would like to plan a Varanasi trip. Please help me with the available services." class="mt-7 inline-flex w-fit cursor-pointer items-center gap-2 font-semibold text-terra hover:underline">Plan your Varanasi visit <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </div>
  </section>
  <footer class="bg-sage-900 text-sage-100 mt-20">
    <div class="max-w-6xl mx-auto px-4 py-12 grid gap-10 md:grid-cols-3">
      <div>
        <h3 class="font-display text-2xl text-white">${CONFIG.name}</h3>
        <p class="mt-3 text-sm text-sage-200">Tours, cars, scooters and local services in Varanasi — planned with care and booked on WhatsApp.</p>
      </div>
      <div>
        <h4 class="font-semibold text-white mb-3">Explore</h4>
        <ul class="space-y-2 text-sm">${NAV.map(n => `<li><a class="hover:text-saffron-400" href="${n[0]}">${n[1]}</a></li>`).join('')}</ul>
      </div>
      <div class="text-sm space-y-2">
        <h4 class="font-semibold text-white mb-3">Reach us</h4>
        <p>📍 ${CONFIG.city}</p>
        <p>📞 ${CONFIG.phoneDisplay}</p>
        <p>✉️ ${CONFIG.email}</p>
        <p>🕖 ${CONFIG.hours}</p>
      </div>
    </div>
    <div class="border-t border-sage-700 text-center text-xs text-sage-200 py-4">© ${new Date().getFullYear()} ${CONFIG.name}. All rights reserved.</div>
  </footer>
  <a href="${waLink('Namaste! I would like to know more about your travel services.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"
     class="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white grid place-items-center shadow-soft hover:scale-105 transition">
    <span class="text-2xl">💬</span>
  </a>`;
  initGuestCarousel(el.querySelector('[data-guest-carousel]'));
}

function initGuestCarousel(carousel) {
  const image = carousel.querySelector('[data-guest-image]');
  const title = carousel.querySelector('[data-guest-title]');
  const caption = carousel.querySelector('[data-guest-caption]');
  const dots = carousel.querySelector('[data-guest-dots]');
  const toggle = carousel.querySelector('[data-guest-toggle]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let activeIndex = 0;
  let timer = null;
  let manuallyPaused = false;
  let hovered = false;
  let focused = false;

  const setSlide = index => {
    activeIndex = (index + GUEST_SLIDES.length) % GUEST_SLIDES.length;
    const slide = GUEST_SLIDES[activeIndex];
    image.src = slide.image;
    image.alt = slide.alt;
    title.textContent = slide.title;
    caption.textContent = slide.caption;
    dots.querySelectorAll('button').forEach((dot, dotIndex) => {
      const active = dotIndex === activeIndex;
      dot.setAttribute('aria-current', active ? 'true' : 'false');
      dot.querySelector('span').className = `block h-2.5 rounded-full transition-all ${active ? 'w-8 bg-terra' : 'w-2.5 bg-sage-300 hover:bg-sage-500'}`;
    });
  };

  dots.innerHTML = GUEST_SLIDES.map((slide, index) => `
    <button type="button" data-guest-index="${index}" aria-label="Show photo: ${slide.title}" aria-current="${index === 0}">
      <span class="block h-2.5 rounded-full transition-all ${index === 0 ? 'w-8 bg-terra' : 'w-2.5 bg-sage-300 hover:bg-sage-500'}"></span>
    </button>`).join('');

  const syncTimer = () => {
    if (timer) window.clearInterval(timer);
    timer = null;
    toggle.hidden = prefersReducedMotion.matches;
    toggle.textContent = manuallyPaused ? 'Play' : 'Pause';
    toggle.setAttribute('aria-label', manuallyPaused ? 'Resume automatic photo rotation' : 'Pause automatic photo rotation');
    if (!prefersReducedMotion.matches && !manuallyPaused && !hovered && !focused && !document.hidden) {
      timer = window.setInterval(() => setSlide(activeIndex + 1), 6500);
    }
  };

  carousel.querySelector('[data-guest-prev]').addEventListener('click', () => setSlide(activeIndex - 1));
  carousel.querySelector('[data-guest-next]').addEventListener('click', () => setSlide(activeIndex + 1));
  dots.addEventListener('click', event => {
    const button = event.target.closest('[data-guest-index]');
    if (button) setSlide(Number(button.dataset.guestIndex));
  });
  toggle.addEventListener('click', () => {
    manuallyPaused = !manuallyPaused;
    syncTimer();
  });
  carousel.addEventListener('mouseenter', () => { hovered = true; syncTimer(); });
  carousel.addEventListener('mouseleave', () => { hovered = false; syncTimer(); });
  carousel.addEventListener('focusin', () => { focused = true; syncTimer(); });
  carousel.addEventListener('focusout', event => {
    if (!carousel.contains(event.relatedTarget)) {
      focused = false;
      syncTimer();
    }
  });
  document.addEventListener('visibilitychange', syncTimer);
  if (prefersReducedMotion.addEventListener) prefersReducedMotion.addEventListener('change', syncTimer);
  else prefersReducedMotion.addListener(syncTimer);
  syncTimer();
}

/* ---------------- Cards ---------------- */
function card(type, i) {
  if (type === 'services') {
    return `
    <article class="service-card">
      <div class="service-card__media">
        <img src="${esc(i.img)}" alt="${esc(i.title)}" loading="lazy" onerror="imgFallback(this)">
        <span class="service-card__tag">${esc(i.tag)}</span>
        <span class="service-card__icon" aria-hidden="true">${esc(i.icon)}</span>
      </div>
      <div class="service-card__body">
        <h3>${esc(i.title)}</h3>
        <p class="service-card__description">${esc(i.desc)}</p>
        <ul class="service-card__features">${i.points.map(p => `<li><span aria-hidden="true">✓</span>${esc(p)}</li>`).join('')}</ul>
        <div class="service-card__footer">
          <div class="service-card__price"><span>${inr(i.price)}</span><small>${esc(i.unit)}</small></div>
          <button data-book="${type}:${i.id}" class="service-card__button">${esc(i.cta)} <span aria-hidden="true">→</span></button>
        </div>
      </div>
    </article>`;
  }

  const priceArea = type === 'packages'
    ? `<div>
         <span class="block text-sm font-semibold text-terra">Price on Call</span>
         <a href="tel:+${CONFIG.whatsapp}" class="block text-xs text-ink/60 mt-1 hover:text-terra">📞 ${esc(CONFIG.phoneDisplay)}</a>
       </div>
       <a href="tel:+${CONFIG.whatsapp}" class="bg-sage-600 hover:bg-sage-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition">Call for Price</a>`
    : type === 'scooters' && i.price == null
    ? `<div><span class="block text-sm font-semibold text-sage-700">Contact for rate</span><span class="block text-xs text-ink/60">${esc(i.unit)}</span></div>
       <button data-book="${type}:${i.id}" class="bg-sage-600 hover:bg-sage-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition">Ask for Rate</button>`
    : `<div><span class="text-2xl font-bold text-saffron-600">${inr(i.price)}</span><span class="block text-xs text-ink/60">${esc(i.unit)}</span></div>
       <button data-book="${type}:${i.id}" class="bg-sage-600 hover:bg-sage-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition">Book Now</button>`;
  return `
  <article class="h-[30rem] bg-white rounded-3xl overflow-hidden shadow-soft border border-sand flex flex-col hover:-translate-y-1 transition duration-300">
    <div class="relative h-60 shrink-0 overflow-hidden bg-gradient-to-br ${GRADS[type]}">
      <img src="${esc(i.img || `assets/img/${type}/${i.id}.jpg`)}" alt="${esc(i.alt || i.title)}" loading="lazy" onerror="imgFallback(this)" class="absolute inset-0 w-full h-full ${type === 'scooters' ? 'object-contain bg-white' : 'object-cover'} object-center">
      <span class="absolute top-3 left-3 bg-cream/95 text-sage-700 text-xs font-semibold px-3 py-1 rounded-full">${esc(i.tag)}</span>
    </div>
    <div class="p-4 flex flex-col flex-1 min-h-0">
      <h3 class="font-display text-xl text-sage-900 line-clamp-2">${esc(i.title)}</h3>
      <p class="text-sm text-ink/70 mt-1.5 line-clamp-2">${esc(i.desc)}</p>
      <ul class="mt-2 space-y-0.5 text-sm text-ink/80 overflow-hidden">${i.points.map(p => `<li class="flex gap-2"><span class="text-sage-500">✔</span>${esc(p)}</li>`).join('')}</ul>
      <div class="mt-auto pt-3 flex items-end justify-between gap-3">
        ${priceArea}
      </div>
    </div>
  </article>`;
}

function renderLists() {
  document.querySelectorAll('[data-list]').forEach(el => {
    const type = el.dataset.list;
    let items = DATA[type] || [];
    if (el.dataset.limit) items = items.slice(0, +el.dataset.limit);
    el.innerHTML = items.map(i => card(type, i)).join('');
  });
}

/* ---------------- Booking modal -> WhatsApp ---------------- */
function injectModal() {
  const m = document.createElement('div');
  m.id = 'book-modal';
  m.className = 'hidden fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm p-4 overflow-y-auto';
  m.innerHTML = `
    <div class="max-w-md mx-auto mt-10 bg-cream rounded-3xl shadow-soft border border-sand p-6">
      <div class="flex justify-between items-start">
        <div><p id="bm-type" class="text-xs font-semibold text-sage-600 uppercase tracking-wider"></p>
        <h3 id="bm-title" class="font-display text-2xl text-sage-900"></h3></div>
        <button id="bm-close" class="w-9 h-9 rounded-full bg-sand text-ink" aria-label="Close">✕</button>
      </div>
      <form id="bm-form" class="mt-4 space-y-3">
        <input required id="bm-name" placeholder="Your name" class="w-full rounded-xl border border-sand bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-200">
        <div class="grid grid-cols-2 gap-3">
          <input required type="date" id="bm-date" class="w-full rounded-xl border border-sand bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-200">
          <input required type="number" min="1" value="1" id="bm-qty" class="w-full rounded-xl border border-sand bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-200">
        </div>
        <p id="bm-qty-label" class="text-xs text-ink/60 -mt-2"></p>
        <textarea id="bm-note" rows="2" placeholder="Pick-up location / special request (optional)" class="w-full rounded-xl border border-sand bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-sage-200"></textarea>
        <div class="flex items-center justify-between bg-sage-50 rounded-xl px-4 py-3 text-sm">
          <span id="bm-pricing-label" class="text-ink/70">Estimated total</span><strong id="bm-total" class="text-sage-700 text-lg"></strong>
        </div>
        <button class="w-full bg-[#25D366] hover:brightness-95 text-white font-semibold py-3 rounded-full">Continue on WhatsApp</button>
        <p class="text-[11px] text-center text-ink/50">Final pricing and availability are confirmed on WhatsApp.</p>
      </form>
    </div>`;
  document.body.appendChild(m);

  let cur = null;
  const open = (type, id) => {
    const item = DATA[type].find(x => x.id === id);
    if (!item) return;
    cur = { type, item };
    document.getElementById('bm-type').textContent = TYPE_LABEL[type];
    document.getElementById('bm-title').textContent = item.title;
    document.getElementById('bm-qty-label').textContent = type === 'packages'
      ? item.qty + ' · Price on call'
      : item.price == null
        ? item.qty + ' · Price on request'
        : item.qty + ' · ' + inr(item.price) + ' ' + item.unit;
    document.getElementById('bm-qty').value = 1;
    document.getElementById('bm-pricing-label').textContent = type === 'packages' || item.price == null ? 'Price' : 'Estimated total';
    const d = document.getElementById('bm-date');
    d.min = new Date().toISOString().split('T')[0];
    updateTotal();
    m.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  };
  const close = () => { m.classList.add('hidden'); document.body.classList.remove('overflow-hidden'); };
  const updateTotal = () => {
    if (!cur) return;
    if (cur.type === 'packages' || cur.item.price == null) {
      document.getElementById('bm-total').textContent = cur.item.price == null ? 'Ask for rate' : 'Call for Price';
      return;
    }
    const q = Math.max(1, +document.getElementById('bm-qty').value || 1);
    document.getElementById('bm-total').textContent = inr(cur.item.price * q);
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-book]');
    if (b) { const [t, id] = b.dataset.book.split(':'); open(t, id); }
  });
  document.getElementById('bm-close').onclick = close;
  m.addEventListener('click', e => { if (e.target === m) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.getElementById('bm-qty').addEventListener('input', updateTotal);

  document.getElementById('bm-form').addEventListener('submit', e => {
    e.preventDefault();
    const { type, item } = cur;
    const q = Math.max(1, +document.getElementById('bm-qty').value || 1);
    const note = document.getElementById('bm-note').value.trim();
    const dateLabel = type === 'cars' || type === 'scooters' ? 'Pick-up date' : 'Date';
    const lines = [
      `Namaste ${CONFIG.name}! 🙏`,
      `I would like to book:`,
      ``,
      `*${TYPE_LABEL[type]}:* ${item.title}`
    ];
    if (type === 'packages') {
      lines.push(`*Price:* Please share the current package price`);
    } else if (item.price == null) {
      lines.push(`*Rate:* Please share the current scooter rental rate`);
    } else {
      lines.push(`*Rate:* ${inr(item.price)} ${item.unit}`);
      lines.push(`*Estimated total:* ${inr(item.price * q)}`);
    }
    lines.push(
      `*${item.qty}:* ${q}`,
      `*${dateLabel}:* ${document.getElementById('bm-date').value}`,
      `*Name:* ${document.getElementById('bm-name').value.trim()}`
    );
    if (note) lines.push(`*Note:* ${note}`);
    lines.push('', 'Please confirm availability. Thank you!');
    window.open(waLink(lines.join('\n')), '_blank', 'noopener');
    close();
  });
}

/* ---------------- Contact form -> WhatsApp ---------------- */
function bindContactForm() {
  const f = document.getElementById('contact-form');
  if (!f) return;
  f.addEventListener('submit', e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const text = [
      `Namaste ${CONFIG.name}! 🙏`,
      `*Name:* ${v('cf-name')}`,
      `*Interested in:* ${v('cf-topic')}`,
      `*Travel date:* ${v('cf-date') || 'Not decided'}`,
      `*Message:* ${v('cf-msg') || '-'}`
    ].join('\n');
    window.open(waLink(text), '_blank', 'noopener');
  });
}

/* generic CTA: <a data-wa="message"> */
function bindWaLinks() {
  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = waLink(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

/* ---------------- Contact page info (filled from CONFIG) ---------------- */
function fillContactInfo() {
  const set = (id, html) => { const e = document.getElementById(id); if (e) e.innerHTML = html; };
  set('c-address', esc(CONFIG.address));
  set('c-phone', `<a class="hover:underline" href="tel:+${CONFIG.whatsapp}">${esc(CONFIG.phoneDisplay)}</a>`);
  set('c-email', `<a class="hover:underline" href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`);
  set('c-hours', esc(CONFIG.hours));
}

/* ---------------- Router: header/footer stay, only <main> changes ---------------- */
function currentKey() {
  const k = location.hash.replace(/^#\/?/, '') || 'home';
  return document.getElementById('tpl-' + k) ? k : 'home';
}

function setActiveNav(key) {
  document.querySelectorAll('[data-nav]').forEach(a => {
    const on = a.dataset.nav === key;
    a.classList.remove(...NAV_ACTIVE, ...NAV_IDLE);
    a.classList.add(...(on ? NAV_ACTIVE : NAV_IDLE));
  });
}

function route() {
  const key = currentKey();
  const app = document.getElementById('app');
  app.innerHTML = document.getElementById('tpl-' + key).innerHTML;
  app.classList.remove('page-in'); void app.offsetWidth; app.classList.add('page-in');
  document.title = TITLES[key];
  const description = META_DESCRIPTIONS[key];
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('meta[property="og:title"]').content = TITLES[key];
  document.querySelector('meta[property="og:description"]').content = description;
  setActiveNav(key);
  renderLists();
  bindContactForm();
  bindWaLinks();
  fillContactInfo();
  const mm = document.getElementById('mobile-menu');
  if (mm) mm.classList.add('hidden');
  window.scrollTo(0, 0);
}

document.addEventListener('DOMContentLoaded', () => {
  renderHeader();   // once
  renderFooter();   // once
  injectModal();    // once
  route();
  window.addEventListener('hashchange', route);
});
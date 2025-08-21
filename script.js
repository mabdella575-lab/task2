  // ---------- Sticky Header background on scroll ----------
    const header = document.getElementById('header');
    const onScrollHeader = () => {
      if(window.scrollY > 50){ header.classList.add('scrolled'); }
      else{ header.classList.remove('scrolled'); }
    };
    onScrollHeader();
    window.addEventListener('scroll', onScrollHeader);

    // ---------- Hamburger ----------
    const hamburger = document.getElementById('hamburger');
    const navList = document.getElementById('nav-list');
    hamburger.addEventListener('click', () => navList.classList.toggle('open'));
    // close menu when clicking a link
    navList.querySelectorAll('a').forEach(a => a.addEventListener('click', ()=> navList.classList.remove('open')));

    // ---------- Fade-in on load & on scroll ----------
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){ e.target.classList.add('show'); observer.unobserve(e.target); }
      });
    },{threshold:.15});
    document.querySelectorAll('.fade-in').forEach(el=>observer.observe(el));

    // ---------- Menu filter ----------
    const chips = document.querySelectorAll('.filters .chip');
    const items = document.querySelectorAll('.menu-grid .item');
    chips.forEach(chip=>{
      chip.addEventListener('click', ()=>{
        chips.forEach(c=>c.classList.remove('active'));
        chip.classList.add('active');
        const f = chip.dataset.filter;
        items.forEach(it=>{
          const show = f === 'all' || it.dataset.category === f;
          it.style.display = show ? 'block' : 'none';
        });
      });
    });

    // ---------- Countdown ----------
    // set target date (change as needed)
    const target = new Date('2025-12-31T23:59:59').getTime();
    const dEl = document.getElementById('d');
    const hEl = document.getElementById('h');
    const mEl = document.getElementById('m');
    const sEl = document.getElementById('s');
    const tick = () => {
      const now = Date.now();
      let diff = Math.max(0, target - now);
      const d = Math.floor(diff / (1000*60*60*24)); diff -= d*24*60*60*1000;
      const h = Math.floor(diff / (1000*60*60)); diff -= h*60*60*1000;
      const m = Math.floor(diff / (1000*60)); diff -= m*60*1000;
      const s = Math.floor(diff / 1000);
      dEl.textContent = String(d).padStart(2,'0');
      hEl.textContent = String(h).padStart(2,'0');
      mEl.textContent = String(m).padStart(2,'0');
      sEl.textContent = String(s).padStart(2,'0');
    };
    tick(); setInterval(tick, 1000);

    // ---------- Testimonials slider ----------
    const slides = document.querySelectorAll('.testi');
const dotsContainer = document.getElementById('dots');
let currentIndex = 0;
let slideInterval;

// إنشاء النقاط (dots) حسب عدد السلايدات
slides.forEach((_, index) => {
  const dot = document.createElement('span');
  dot.classList.add('dot');
  if (index === 0) dot.classList.add('active');
  dot.addEventListener('click', () => showSlide(index));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

// عرض سلايد معين
function showSlide(index) {
  slides.forEach(slide => slide.style.display = 'none');
  dots.forEach(dot => dot.classList.remove('active'));

  slides[index].style.display = 'flex';
  dots[index].classList.add('active');
  currentIndex = index;
}

// بدء السلايدر التلقائي
function startSlider() {
  slideInterval = setInterval(() => {
    currentIndex++;
    if (currentIndex >= slides.length) {
      currentIndex = 0;
    }
    showSlide(currentIndex);
  }, 5000); // 5 ثواني
}

// إيقاف السلايدر
function stopSlider() {
  clearInterval(slideInterval);
}

// تشغيل أول سلايد
showSlide(currentIndex);
startSlider();

    // ---------- Reserve form (demo) ----------
    const form = document.getElementById('reserveForm');
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      alert(`تم استلام حجزك يا ${data.name} لعدد ${data.people} بتاريخ ${data.date}. سنعاود الاتصال للتأكيد.`);
      form.reset();
    });

    // ---------- Year ----------
    document.getElementById('year').textContent = new Date().getFullYear();

    // Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');

darkModeToggle.addEventListener('click', function(e) {
  e.preventDefault();
  document.body.classList.toggle('dark-mode');

  // تغيير النص في الزر حسب الوضع
  if(document.body.classList.contains('dark-mode')){
    darkModeToggle.textContent = '☀️';
  } else {
    darkModeToggle.textContent = '🌙';
  }
});

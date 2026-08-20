document.addEventListener('DOMContentLoaded', function () {

  /* Hero background slider */
  var slides = document.querySelectorAll('.hero-slide');
  if (slides.length) {
    var idx = 0;
    setInterval(function () {
      slides[idx].classList.remove('active');
      idx = (idx + 1) % slides.length;
      slides[idx].classList.add('active');
    }, 4500);
  }

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* Animated stat counters */
  var counters = document.querySelectorAll('[data-count]');
  if (counters.length && 'IntersectionObserver' in window) {
    var counted = new WeakSet();
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !counted.has(entry.target)) {
          counted.add(entry.target);
          var el = entry.target;
          var target = parseInt(el.getAttribute('data-count'), 10);
          var suffix = el.getAttribute('data-suffix') || '';
          var current = 0;
          var step = Math.max(1, Math.round(target / 60));
          var timer = setInterval(function () {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = current + suffix;
          }, 20);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* Navbar shrink on scroll */
  var nav = document.querySelector('.navbar-nps');
  if (nav) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 40) { nav.classList.add('shadow-sm'); }
      else { nav.classList.remove('shadow-sm'); }
    });
  }

  /* Simple lightbox for gallery */
  var galleryLinks = document.querySelectorAll('[data-lightbox]');
  var lb = document.getElementById('lightbox');
  if (galleryLinks.length && lb) {
    var lbImg = lb.querySelector('img');
    galleryLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        lbImg.src = link.getAttribute('href');
        lb.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });
    lb.addEventListener('click', function () {
      lb.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  /* Enquiry / contact form (front-end only, no backend configured) */
  var forms = document.querySelectorAll('.js-enquiry-form');
  forms.forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = form.querySelector('.form-note');
      if (note) {
        note.textContent = 'Thanks — your enquiry details are ready. Please call 08048039717 or WhatsApp us to confirm your booking instantly.';
        note.classList.add('text-forest', 'fw-semibold');
      }
      form.reset();
    });
  });

});

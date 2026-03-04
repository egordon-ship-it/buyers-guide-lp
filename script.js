(function () {
  'use strict';

  // Lead form
  var form = document.getElementById('lead-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      // Replace with your actual endpoint / CRM integration
      // var data = new FormData(form);
      // fetch('/your-lead-endpoint', { method: 'POST', body: data });
      console.log('Lead form submitted');
      alert('Thanks! Your guide download will begin shortly.');
    });
  }

  // Fade-in-up: add .visible when element enters viewport
  var fadeEls = document.querySelectorAll('.fade-in-up');
  if (fadeEls.length && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { rootMargin: '0px 0px -40px 0px', threshold: 0.1 }
    );
    fadeEls.forEach(function (el) {
      observer.observe(el);
    });
  } else if (fadeEls.length) {
    fadeEls.forEach(function (el) {
      el.classList.add('visible');
    });
  }

  // Parallax: hero background drift on scroll (5–10%)
  var hero = document.querySelector('.hero');
  var heroBg = document.querySelector('.hero__bg');
  if (hero && heroBg) {
    function parallax() {
      var y = window.scrollY;
      var rate = 0.08;
      heroBg.style.transform = 'translate3d(0, ' + y * rate + 'px, 0)';
    }
    window.addEventListener('scroll', parallax, { passive: true });
  }
})();

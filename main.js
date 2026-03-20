    /* ---- LOADER ---- */
    window.addEventListener('load', function() {
      setTimeout(function() {
        var loader = document.getElementById('loader');
        if (loader) loader.classList.add('hidden');
        document.querySelectorAll('#hero .reveal').forEach(function(el, i) {
          setTimeout(function() { el.classList.add('visible'); }, i * 120);
        });
      }, 900);
    });

    /* ---- NAVBAR SCROLL (null-safe) ---- */
    var navbar = document.querySelector('.navbar');
    var scrollTopBtn = document.getElementById('scrolltop');

    window.addEventListener('scroll', function() {
      if (navbar) {
        if (window.scrollY > 60) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
      }
      if (scrollTopBtn) {
        if (window.scrollY > 600) scrollTopBtn.classList.add('visible');
        else scrollTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    /* ---- PARALLAX HERO BG ---- */
    var heroBg = document.getElementById('heroBg');
    window.addEventListener('scroll', function() {
      if (heroBg && window.scrollY < window.innerHeight) {
        heroBg.style.transform = 'scale(1.05) translateY(' + (window.scrollY * 0.2) + 'px)';
      }
    }, { passive: true });

    /* ---- MOBILE MENU (FIX: toggles 'navMenu', matches HTML id) ---- */
    function toggleMenu() {
      var ham = document.getElementById('hamburger');
      var nav = document.getElementById('navMenu');
      if (!ham || !nav) return;
      var isOpen = ham.classList.toggle('open');
      nav.classList.toggle('open', isOpen);
      ham.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }

    /* ---- REVEAL ON SCROLL ---- */
    var revealObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(function(el) {
      if (!el.closest('#hero')) revealObserver.observe(el);
    });

    /* ---- TECH BAR OBSERVER ---- */
    var barObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('.tech-bar-fill').forEach(function(bar) {
            var w = bar.getAttribute('data-width');
            if (w) setTimeout(function() { bar.style.width = w + '%'; }, 200);
          });
        }
      });
    }, { threshold: 0.3 });

    document.querySelectorAll('.tech-category').forEach(function(cat) {
      barObserver.observe(cat);
    });

    /* ---- COUNTER ANIMATION ---- */
    var countersStarted = false;
    function startCounters() {
      if (countersStarted) return;
      countersStarted = true;
      document.querySelectorAll('.counter-num').forEach(function(el) {
        var target = parseInt(el.getAttribute('data-target'), 10);
        var duration = 1800;
        var start = null;
        function step(timestamp) {
          if (!start) start = timestamp;
          var progress = Math.min((timestamp - start) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target);
          if (progress < 1) requestAnimationFrame(step);
          else el.textContent = target;
        }
        requestAnimationFrame(step);
      });
    }

    var heroEl = document.getElementById('hero');
    if (heroEl) {
      new IntersectionObserver(function(entries) {
        if (entries[0].isIntersecting) startCounters();
      }, { threshold: 0.3 }).observe(heroEl);
    }

    var metricsEl = document.querySelector('.metrics-row');
    if (metricsEl) {
      new IntersectionObserver(function(entries) {
        if (entries[0].isIntersecting) startCounters();
      }, { threshold: 0.3 }).observe(metricsEl);
    }

    /* ---- SERVICE FILTER TABS (FIX: pass event as param, not bare global) ---- */
    function filterService(type, e) {
      document.querySelectorAll('.pillar-tab').forEach(function(tab) {
        tab.classList.remove('active');
      });
      if (e && e.target) e.target.classList.add('active');

      document.querySelectorAll('.service-card').forEach(function(card) {
        var show = (type === 'all' || card.getAttribute('data-pillar') === type);
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        card.style.opacity   = show ? '1'    : '0.25';
        card.style.transform = show ? 'scale(1)' : 'scale(0.98)';
      });
    }

    /* ---- CONTACT FORM ---- */
    function submitForm(e) {
      e.preventDefault();
      var btn = e.target.querySelector('button[type="submit"]');
      if (btn) { btn.textContent = 'Submitting...'; btn.disabled = true; btn.style.opacity = '0.7'; }
      setTimeout(function() {
        var fc = document.getElementById('formContent');
        var fs = document.getElementById('formSuccess');
        if (fc) fc.style.display = 'none';
        if (fs) fs.style.display = 'block';
      }, 1200);
    }

    /* ---- ACTIVE NAV HIGHLIGHT ---- */
    var sections  = document.querySelectorAll('section[id], #cloudstrip');
    var navLinks  = document.querySelectorAll('.nav-menu a');

    new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + id) link.classList.add('active');
          });
        }
      });
    }, { threshold: 0.4 }).observe && sections.forEach(function(s) {
      new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute('id');
            navLinks.forEach(function(link) {
              link.classList.remove('active');
              if (link.getAttribute('href') === '#' + id) link.classList.add('active');
            });
          }
        });
      }, { threshold: 0.4 }).observe(s);
    });
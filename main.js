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


    // this is sepearte js for footer updateion for policy
    (function () {

  // Dynamic copyright year
  var yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ── Content for each modal ────────────────────────────────
  var legalContent = {

    privacy: {
      title: 'Privacy Policy',
      icon: 'fa-shield-halved',
      meta: 'RenAI Global Solutions Private Limited &bull; Effective: 1 January 2026',
      body: `
<h3>1. Introduction</h3>
<p>RenAI Global Solutions Private Limited is committed to protecting your personal data. This Privacy Policy explains how we collect, use, store, and protect information you provide when you interact with our website at <strong>www.renaiglobal.com</strong> or engage with our services.</p>
<h3>2. Information We Collect</h3>
<p>We collect the following types of information:</p>
<ul>
  <li><strong>Contact Information:</strong> Name, email address, phone number, company name and role submitted via our Engagement Request form.</li>
  <li><strong>Technical Data:</strong> IP address, browser type, device information, and pages visited — collected automatically via server logs and analytics tools.</li>
  <li><strong>Communication Data:</strong> Content of any emails or messages you send to us.</li>
</ul>
<p>We do <strong>not</strong> collect payment or financial information directly. No cookies for advertising or third-party tracking are deployed on this website.</p>
<h3>3. How We Use Your Information</h3>
<ul>
  <li>To respond to your engagement or project enquiries.</li>
  <li>To schedule and conduct discovery sessions with your team.</li>
  <li>To send service-related communications (no marketing emails without explicit consent).</li>
  <li>To improve our website experience and monitor performance.</li>
  <li>To comply with applicable legal obligations under Indian law (IT Act 2000 and SPDI Rules 2011).</li>
</ul>
<h3>4. Data Sharing</h3>
<p>We do <strong>not</strong> sell, rent, or trade your personal information to third parties. Data may be shared with:</p>
<ul>
  <li>Internal engineering and business development teams on a need-to-know basis.</li>
  <li>Cloud service providers (Microsoft Azure, AWS, GCP) solely for hosting and infrastructure purposes — bound by their respective data processing agreements.</li>
  <li>Legal or regulatory authorities if required by law.</li>
</ul>
<h3>5. Data Retention</h3>
<p>Enquiry and contact form data is retained for a maximum of <strong>24 months</strong> from the date of last contact. Technical/log data is retained for up to <strong>90 days</strong>. You may request deletion at any time.</p>
<h3>6. Your Rights</h3>
<p>Under applicable Indian data protection law, you have the right to:</p>
<ul>
  <li>Access the personal data we hold about you.</li>
  <li>Request correction of inaccurate data.</li>
  <li>Request deletion of your data ("Right to be Forgotten").</li>
  <li>Withdraw consent for any processing based on consent.</li>
</ul>
<p>To exercise any right, email us at <strong>admin@renaiglobal.com</strong> with the subject line "Data Privacy Request".</p>
<h3>7. Security</h3>
<p>We implement industry-standard technical and organisational measures — including TLS encryption in transit, access controls, and secure cloud storage — to protect your data against unauthorised access, loss, or disclosure.</p>
<h3>8. Changes to This Policy</h3>
<p>We may update this Privacy Policy from time to time. The effective date at the top will be updated accordingly. Continued use of our website constitutes acceptance of the revised policy.</p>
<h3>9. Contact</h3>
<p>RenAI Global Solutions Private Limited<br>BHIVE Workspace, No.112, AKR Tech Park, 7th Mile Hosur Rd, Kudlu Gate,<br>Bengaluru, Karnataka – 560068, India<br>Email: <a href="mailto:admin@renaiglobal.com">admin@renaiglobal.com</a><br>Phone: +91 75983 26133</p>
`
    },

    terms: {
      title: 'Terms of Service',
      icon: 'fa-file-lines',
      meta: 'RenAI Global Solutions Private Limited &bull; Effective: 1 January 2026',
      body: `
<h3>1. Acceptance of Terms</h3>
<p>By accessing or using the website at <strong>www.renaiglobal.com</strong>, you agree to be bound by these Terms of Service. If you do not agree, please discontinue use of this website immediately.</p>
<h3>2. Services Description</h3>
<p>RenAI Global Solutions Private Limited is a cloud-native engineering firm providing Generative AI systems, enterprise software development, cloud architecture, DevOps, UI/UX engineering, and cloud migration services. The website serves as an informational and lead-generation platform; no services are contracted directly through the website.</p>
<h3>3. Intellectual Property</h3>
<p>All content on this website — including text, graphics, logos, case studies, architectural descriptions, code samples, and design elements — is the exclusive intellectual property of RenAI Global Solutions Private Limited or its licensors.</p>
<ul>
  <li>You may not reproduce, republish, or commercially exploit any content without prior written consent from RenAI.</li>
  <li>Limited personal, non-commercial use (e.g., sharing a link, printing for personal reference) is permitted.</li>
</ul>
<h3>4. Engagement Requests</h3>
<p>Submitting an Engagement Request form does not constitute a binding contract. It initiates a discovery conversation. Any formal engagement is governed by a separately executed Master Services Agreement (MSA) and Statement of Work (SOW) signed by both parties.</p>
<h3>5. Accuracy of Information</h3>
<p>RenAI makes no warranties — express or implied — regarding the completeness or accuracy of content presented on this website. Technology, pricing, and capability information may change without notice.</p>
<h3>6. Limitation of Liability</h3>
<p>To the fullest extent permitted by applicable law, RenAI Global Solutions Private Limited shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of this website or reliance on its content.</p>
<h3>7. Third-Party Links</h3>
<p>This website may contain links to third-party websites. RenAI has no control over and accepts no responsibility for the content, privacy policies, or practices of any third-party site.</p>
<h3>8. Governing Law & Jurisdiction</h3>
<p>These Terms of Service shall be governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts of <strong>Bengaluru, Karnataka, India</strong>.</p>
<h3>9. Modifications</h3>
<p>RenAI reserves the right to modify these Terms of Service at any time. Continued use of the website after changes constitutes acceptance of the updated terms.</p>
<h3>10. Contact</h3>
<p>RenAI Global Solutions Private Limited<br>Email: <a href="mailto:admin@renaiglobal.com">admin@renaiglobal.com</a><br>Phone: +91 75983 26133</p>
`
    }

  };

  // ── Open modal ────────────────────────────────────────────
  window.openLegalModal = function (type) {
    var data = legalContent[type];
    if (!data) return;
    document.getElementById('legalModalTitle').textContent = data.title;
    document.getElementById('legalModalIcon').className = 'fa-solid ' + data.icon + ' legal-modal-icon';
    document.getElementById('legalModalMeta').innerHTML = data.meta;
    document.getElementById('legalModalBody').innerHTML = data.body;
    var overlay = document.getElementById('legalModalOverlay');
    overlay.style.display = 'flex';
    document.body.classList.add('legal-modal-open');
    document.getElementById('legalModalBody').scrollTop = 0;
    setTimeout(function () {
      var btn = overlay.querySelector('.legal-modal-close');
      if (btn) btn.focus();
    }, 80);
  };

  // ── Close modal ───────────────────────────────────────────
  window.closeLegalModal = function () {
    var overlay = document.getElementById('legalModalOverlay');
    if (overlay) overlay.style.display = 'none';
    document.body.classList.remove('legal-modal-open');
  };

  // ── Close on backdrop click ───────────────────────────────
  document.addEventListener('click', function (e) {
    var overlay = document.getElementById('legalModalOverlay');
    if (overlay && e.target === overlay) closeLegalModal();
  });

  // ── Close on Escape key ───────────────────────────────────
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var overlay = document.getElementById('legalModalOverlay');
      if (overlay && overlay.style.display === 'flex') closeLegalModal();
    }
  });

})();
/* Rhomu Care College - navbar + section interactions */
(function () {
    'use strict';

var header = document.getElementById('siteHeader');
     var progress = document.getElementById('scrollProgress');
     var toTop = document.getElementById('toTop');
     var navPanel = document.getElementById('navPanel');
     var navToggle = document.getElementById('navToggle');
     var backdrop = document.getElementById('drawerBackdrop');
     var isMobile = function () { return window.matchMedia('(max-width: 960px)').matches; };

    /* ---------- sticky header + progress + to-top ---------- */
    function onScroll() {
        var y = window.scrollY || document.documentElement.scrollTop;
        header.classList.toggle('is-stuck', y > 40);
        toTop.classList.toggle('is-shown', y > 500);

        var h = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ---------- mobile drawer ---------- */
    function setDrawer(open) {
        navPanel.classList.toggle('is-open', open);
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        if (open) {
            backdrop.hidden = false;
            requestAnimationFrame(function () { backdrop.classList.add('is-shown'); });
            document.body.style.overflow = 'hidden';
        } else {
            backdrop.classList.remove('is-shown');
            document.body.style.overflow = '';
            setTimeout(function () { if (!navPanel.classList.contains('is-open')) backdrop.hidden = true; }, 320);
        }
    }
    navToggle.addEventListener('click', function () {
        setDrawer(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    backdrop.addEventListener('click', function () { setDrawer(false); });
document.addEventListener('keydown', function (e) {
         if (e.key === 'Escape') {
             if (navPanel.classList.contains('is-open')) setDrawer(false);
             closeMega();
         }
     });
    window.addEventListener('resize', function () {
        if (!isMobile() && navPanel.classList.contains('is-open')) setDrawer(false);
    });

/* ---------- mega menu: keyboard + tap support ---------- */
    var megaItems = Array.prototype.slice.call(document.querySelectorAll('.has-mega'));
    function closeMega() {
        megaItems.forEach(function (item) { item.classList.remove('is-open'); });
    }
    megaItems.forEach(function (item) {
        var link = item.querySelector('.nav-link');
        link.addEventListener('click', function (e) {
            if (!isMobile()) return;
            e.preventDefault();
            var open = item.classList.contains('is-open');
            closeMega();
            item.classList.toggle('is-open', !open);
        });
        link.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                item.classList.add('is-open');
                var first = item.querySelector('.mega-col a');
                if (first) first.focus();
            }
        });
    });
    document.addEventListener('click', function (e) {
        if (!e.target.closest('.has-mega')) closeMega();
    });

    /* ---------- close drawer after choosing a link ---------- */
    navPanel.addEventListener('click', function (e) {
        var link = e.target.closest('a[href^="#"]');
        if (link && isMobile() && !link.classList.contains('nav-link')) setDrawer(false);
    });

    /* ---------- scroll spy for active nav link ---------- */
    var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-menu .nav-link'));
    var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            navLinks.forEach(function (link) {
                var isActive = link.getAttribute('href') === '#' + entry.target.id;
                link.classList.toggle('is-active', isActive);
                if (isActive) link.setAttribute('aria-current', 'page');
                else link.removeAttribute('aria-current');
            });
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });

    /* ---------- reveal on scroll ---------- */
    var revealer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { revealer.observe(el); });

    /* ---------- count up ---------- */
    var counters = document.querySelectorAll('[data-count]');
    var counterObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            countUp(entry.target);
            counterObserver.unobserve(entry.target);
        });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { counterObserver.observe(el); });

    function countUp(el) {
        var target = parseInt(el.getAttribute('data-count'), 10) || 0;
        var duration = 1400;
        var start = performance.now();
        function frame(now) {
            var p = Math.min((now - start) / duration, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            var value = Math.round(target * eased);
            el.textContent = target >= 1000 ? value.toLocaleString('en-US') : value + '+';
            if (p < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
    }

/* ---------- image slideshow wallpaper ---------- */
     var slides = document.querySelectorAll('.hero-slide');
     var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     var slideIndex = 0;
     var slideTimer = null;
     function showSlide(i) {
         slides.forEach(function (s, idx) { 
             if (idx === i) {
                 s.classList.add('active');
             } else {
                 s.classList.remove('active');
             }
         });
     }
     function nextSlide() {
         if (reduced) return;
         slideIndex = (slideIndex + 1) % slides.length;
         showSlide(slideIndex);
     }
     function startSlides() {
         if (slideTimer === null && slides.length > 1) {
             slideTimer = setInterval(nextSlide, 6000);
         }
     }
     function stopSlides() {
         if (slideTimer !== null) { clearInterval(slideTimer); slideTimer = null; }
     }
     startSlides();
     document.addEventListener('visibilitychange', function () {
         if (document.hidden) stopSlides();
         else if (!reduced) startSlides();
     });
})();

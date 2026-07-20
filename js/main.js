/* On High Roofing — animation layer.
   Everything here is progressive enhancement: the page reads fine without it. */
(function () {
  'use strict';

  var docEl = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';

  /* ---------- Mobile menu (works with or without GSAP) ---------- */
  var burger = document.querySelector('.navbar__burger');
  if (burger) {
    burger.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      burger.setAttribute('aria-expanded', String(open));
      var nav = document.querySelector('.navbar');
      if (open && nav) nav.classList.remove('is-hidden');
      if (lenis) { open ? lenis.stop() : lenis.start(); }
    });
    document.querySelectorAll('.mobile-menu a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('menu-open');
        burger.setAttribute('aria-expanded', 'false');
        if (lenis) lenis.start();
      });
    });
  }

  /* If motion is off or GSAP failed to load: reveal everything and bail. */
  if (reduceMotion || !hasGsap) {
    docEl.classList.add('loaded');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Lenis smooth scroll ---------- */
  var lenis = null;
  if (typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
    /* Keep GSAP's default lag smoothing: without it, any hiccup while the
       page is loading (image decode, font swap, layout) makes GSAP treat
       the gap as "lost time" and jump animations straight to their end
       state to catch up - which is why the hero's blur reveal could play
       out invisibly before the page ever became visible. */
  }

  /* Anchor scrolling through Lenis */
  document.querySelectorAll('[data-scroll]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (!id || id.charAt(0) !== '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) { lenis.scrollTo(target, { offset: 0 }); }
      else { target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  /* ---------- Preloader + hero intro ---------- */
  var preloader = document.querySelector('.preloader');
  var heroLines = gsap.utils.toArray('.hero__title .line > span');
  var heroImg = document.querySelector('.hero__media img');

  gsap.set(heroLines, { yPercent: 112 });
  gsap.set(['.hero__script', '.hero__sub', '.hero__actions', '.hero__foot'], { autoAlpha: 0, y: 24 });
  if (heroImg) gsap.set(heroImg, { scale: 1.22, filter: 'blur(22px)' });

  var intro = gsap.timeline({ paused: true });
  intro
    .to(preloader.querySelectorAll('.preloader__script, .preloader__name'), {
      autoAlpha: 0, y: -30, duration: 0.5, stagger: 0.08, ease: 'power2.in', delay: 0.55
    })
    .to(preloader, { yPercent: -100, duration: 0.85, ease: 'power4.inOut' })
    .add(function () { docEl.classList.add('loaded'); })
    .addLabel('curtainGone')
    .to(heroImg, { scale: 1, filter: 'blur(0px)', duration: 1.9, ease: 'power2.out' }, 'curtainGone')
    .to(heroLines, { yPercent: 0, duration: 1, stagger: 0.12, ease: 'power4.out' }, 'curtainGone+=0.2')
    .to('.hero__script', { autoAlpha: 1, y: 0, duration: 0.6 }, 'curtainGone+=0.45')
    .to(['.hero__sub', '.hero__actions'], { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.1 }, 'curtainGone+=0.4')
    .to('.hero__foot', { autoAlpha: 1, y: 0, duration: 0.6 }, 'curtainGone+=0.4');

  if (document.readyState === 'complete') { intro.play(); }
  else { window.addEventListener('load', function () { intro.play(); }); }
  /* Safety net: never trap the user behind the curtain. */
  setTimeout(function () { if (intro.progress() === 0) intro.play(); }, 3500);

  /* Hero parallax on scroll */
  gsap.to('.hero__media', {
    yPercent: 14,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
  });

  /* ---------- Navbar hide/show ---------- */
  var navbar = document.querySelector('.navbar');
  ScrollTrigger.create({
    start: 'top -120',
    end: 'max',
    onUpdate: function (self) {
      if (document.body.classList.contains('menu-open')) return;
      navbar.classList.toggle('is-hidden', self.direction === 1);
    }
  });

  /* ---------- Marquee ---------- */
  var marqueeTrack = document.querySelector('.marquee__track');
  if (marqueeTrack) {
    var groupWidth = marqueeTrack.querySelector('.marquee__group').offsetWidth;
    var marqueeTween = gsap.to(marqueeTrack, {
      x: -groupWidth,
      duration: 18,
      ease: 'none',
      repeat: -1,
      modifiers: { x: function (x) { return (parseFloat(x) % groupWidth) + 'px'; } }
    });
    var marqueeEl = document.querySelector('.marquee');
    if (marqueeEl) {
      marqueeEl.addEventListener('mouseenter', function () { gsap.to(marqueeTween, { timeScale: 0, duration: 0.4 }); });
      marqueeEl.addEventListener('mouseleave', function () { gsap.to(marqueeTween, { timeScale: 1, duration: 0.4 }); });
    }
  }

  /* ---------- Generic reveals ---------- */
  gsap.utils.toArray('[data-reveal]').forEach(function (el) {
    gsap.fromTo(el,
      { autoAlpha: 0, y: 40 },
      {
        autoAlpha: 1, y: 0, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%' }
      });
  });
  gsap.utils.toArray('[data-reveal-right]').forEach(function (el) {
    gsap.fromTo(el,
      { autoAlpha: 0, x: 80 },
      {
        autoAlpha: 1, x: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%' }
      });
  });

  /* Heading line-mask reveals: text rises up from behind a hard clip, like a blind lifting */
  gsap.utils.toArray('.reveal-line__inner').forEach(function (el) {
    gsap.fromTo(el,
      { yPercent: 115 },
      {
        yPercent: 0, duration: 1.1, ease: 'power4.out',
        scrollTrigger: { trigger: el, start: 'top 88%' }
      });
  });

  /* ---------- Blur-focus image reveals ----------
     Images arrive softly blurred and slightly oversized, then rack into
     sharp focus — the "focus pull" treatment. Kept separate from any
     existing scale/parallax tween on the same element so the two never
     fight over the transform property mid-animation. */
  function blurFocusReveal(el, opts) {
    if (!el) return;
    var o = opts || {};
    if (o.lockTransition) gsap.set(el, { transition: 'none' });
    var fromVars = { filter: 'blur(20px)' };
    var toVars = {
      filter: 'blur(0px)',
      duration: o.duration || 1.3,
      ease: 'power3.out',
      scrollTrigger: { trigger: o.trigger || el, start: o.start || 'top 82%' },
      onComplete: function () { gsap.set(el, { clearProps: o.clearProps || 'filter' }); }
    };
    if (o.scale !== false) {
      fromVars.scale = o.fromScale || 1.15;
      toVars.scale = 1;
    }
    gsap.fromTo(el, fromVars, toVars);
  }
  gsap.utils.toArray('.work__card img').forEach(function (img) {
    blurFocusReveal(img, {
      trigger: '.work', start: 'top 75%', duration: 1.15,
      lockTransition: true, clearProps: 'filter,transform,transition'
    });
  });

  /* Service rows cascade in */
  gsap.utils.toArray('.services__row').forEach(function (row, i) {
    gsap.fromTo(row,
      { autoAlpha: 0, y: 34 },
      {
        autoAlpha: 1, y: 0, duration: 0.7, delay: (i % 3) * 0.06, ease: 'power2.out',
        scrollTrigger: { trigger: row, start: 'top 90%' }
      });
  });

  /* ---------- Pinned horizontal work gallery (desktop) ---------- */
  ScrollTrigger.matchMedia({
    '(min-width: 769px)': function () {
      var track = document.querySelector('.work__track');
      var pin = document.querySelector('.work__pin');
      if (!track || !pin) return;
      var getDistance = function () {
        return Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
      };
      gsap.to(track, {
        x: function () { return -getDistance(); },
        ease: 'none',
        scrollTrigger: {
          trigger: '.work',
          start: 'top top',
          end: function () { return '+=' + getDistance(); },
          pin: pin,
          scrub: 1,
          invalidateOnRefresh: true
        }
      });
    }
  });

  /* ---------- Service hover preview (fine pointer) ---------- */
  if (window.matchMedia('(pointer: fine)').matches) {
    var preview = document.querySelector('.services__preview');
    var previewImg = preview ? preview.querySelector('img') : null;
    if (preview && previewImg) {
      var xTo = gsap.quickTo(preview, 'x', { duration: 0.5, ease: 'power3.out' });
      var yTo = gsap.quickTo(preview, 'y', { duration: 0.5, ease: 'power3.out' });
      window.addEventListener('mousemove', function (e) {
        xTo(e.clientX + 28);
        yTo(e.clientY - 120);
      });
      document.querySelectorAll('.services__row').forEach(function (row) {
        row.addEventListener('mouseenter', function () {
          previewImg.src = row.getAttribute('data-preview');
          gsap.to(preview, { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'power2.out' });
        });
        row.addEventListener('mouseleave', function () {
          gsap.to(preview, { autoAlpha: 0, scale: 0.9, duration: 0.3, ease: 'power2.in' });
        });
      });
    }

    /* ---------- Cursor dot ---------- */
    var cursor = document.querySelector('.cursor');
    if (cursor) {
      var cx = gsap.quickTo(cursor, 'x', { duration: 0.18, ease: 'power2.out' });
      var cy = gsap.quickTo(cursor, 'y', { duration: 0.18, ease: 'power2.out' });
      window.addEventListener('mousemove', function (e) {
        document.body.classList.add('cursor-on');
        cx(e.clientX);
        cy(e.clientY);
      });
      document.querySelectorAll('a, button, .services__row').forEach(function (el) {
        el.addEventListener('mouseenter', function () { document.body.classList.add('cursor-grow'); });
        el.addEventListener('mouseleave', function () { document.body.classList.remove('cursor-grow'); });
      });
    }

    /* ---------- Magnetic buttons ---------- */
    document.querySelectorAll('.btn').forEach(function (btn) {
      var mx = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
      var my = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.3);
        my((e.clientY - r.top - r.height / 2) * 0.4);
      });
      btn.addEventListener('mouseleave', function () { mx(0); my(0); });
    });
  }

  /* ---------- About image blur reveal + parallax ---------- */
  var aboutImg = document.querySelector('.about__media img');
  if (aboutImg) {
    blurFocusReveal(aboutImg, { trigger: '.about__media', scale: false, duration: 1.4 });
    gsap.fromTo(aboutImg, { yPercent: -8, scale: 1.12 }, {
      yPercent: 8,
      scale: 1.12,
      ease: 'none',
      scrollTrigger: { trigger: '.about__media', start: 'top bottom', end: 'bottom top', scrub: true }
    });
  }

  /* ---------- CTA background blur reveal + drift ---------- */
  blurFocusReveal(document.querySelector('.cta__media img'), { trigger: '.cta', scale: false, duration: 1.6 });
  gsap.fromTo('.cta__media img', { yPercent: -10, scale: 1.15 }, {
    yPercent: 10,
    scale: 1.15,
    ease: 'none',
    scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  /* ---------- Stat counter ---------- */
  document.querySelectorAll('[data-count-to]').forEach(function (el) {
    var target = parseInt(el.getAttribute('data-count-to'), 10);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: function () {
        var obj = { val: 0 };
        gsap.to(obj, {
          val: target, duration: 1.6, ease: 'power2.out',
          onUpdate: function () { el.textContent = Math.round(obj.val); }
        });
      }
    });
  });

  /* ---------- Footer watermark rise ---------- */
  gsap.fromTo('.footer__watermark', { yPercent: 45 }, {
    yPercent: 0,
    ease: 'none',
    scrollTrigger: { trigger: '.footer', start: 'top 90%', end: 'bottom bottom', scrub: true }
  });
})();

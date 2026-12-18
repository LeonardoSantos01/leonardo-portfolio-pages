/* No animation library required. Motion follows system accessibility preferences. */
(() => {
  const root = document.documentElement,
    reduce = matchMedia('(prefers-reduced-motion: reduce)'),
    pointer = matchMedia('(hover:hover) and (pointer:fine)');
  const byId = (id) => document.getElementById(id),
    hero = document.querySelector('.cinematic-hero'),
    role = document.querySelector('.hero-role');
  const switcher = byId('themeSwitch'),
    topButton = byId('backTop');
  Object.assign(words, {
    motionExplore: p('Arquitetura de sistemas', 'Systems architecture'),
    motionExploreDesc: p('Explore as quatro áreas', 'Explore four focus areas'),
  });
  function labelControls() {
    const light = root.dataset.theme === 'light';
    const title =
      lang === 'pt'
        ? light
          ? 'Ativar tema escuro'
          : 'Ativar tema claro'
        : light
          ? 'Switch to dark theme'
          : 'Switch to light theme';
    switcher.setAttribute('aria-label', title);
    switcher.title = title;
    const top = lang === 'pt' ? 'Voltar ao topo' : 'Back to top';
    topButton.title = top;
    topButton.setAttribute('aria-label', top);
  }
  function theme(value) {
    root.dataset.theme = value;
    document.querySelector('meta[name=theme-color]').content =
      value === 'light' ? '#f2f5f9' : '#0d111a';
    labelControls();
  }
  let stored = 'dark';
  try {
    stored = localStorage.getItem('ls-theme') || 'dark';
  } catch {}
  theme(stored === 'light' ? 'light' : 'dark');
  switcher.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    theme(next);
    try {
      localStorage.setItem('ls-theme', next);
    } catch {}
  });
  const ambience = document.createElement('div');
  ambience.className = 'ambient-field';
  ambience.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 24; i++) {
    const d = document.createElement('i');
    d.className = 'ambient-dot';
    d.style.cssText = `left:${(i * 37.137 + 7) % 100}%;top:${(i * 23.751 + 4) % 100}%;--size:${(i % 3) + 1.4}px;--duration:${6 + (i % 7)}s;--delay:${-i * 1.19}s;--drift:${(i % 2 ? -1 : 1) * (13 + (i % 7) * 5)}px`;
    ambience.append(d);
  }
  document.body.prepend(ambience);
  // Native mouse cursor stays visible. A second, softly eased ring follows it.
  const ring = document.createElement('div');
  ring.className = 'cursor-halo';
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(ring);
  let x = 0,
    y = 0,
    fx = 0,
    fy = 0,
    frame = 0,
    tracking = false;
  function follow() {
    frame = 0;
    if (!tracking || reduce.matches || !pointer.matches) return;
    fx += (x - fx) * 0.23;
    fy += (y - fy) * 0.23;
    ring.style.transform = `translate3d(${fx}px,${fy}px,0) translate(-50%,-50%)`;
    if (Math.abs(fx - x) + Math.abs(fy - y) > 0.35) frame = requestAnimationFrame(follow);
  }
  document.addEventListener(
    'pointermove',
    (e) => {
      if (!pointer.matches || reduce.matches || e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      if (!tracking) {
        fx = x;
        fy = y;
        tracking = true;
      }
      ring.classList.add('active');
      ring.classList.toggle(
        'interactive',
        Boolean(e.target.closest('a,button,input,select,summary')),
      );
      const card = e.target.closest('.motion-card');
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--pointer-x', `${e.clientX - r.left}px`);
        card.style.setProperty('--pointer-y', `${e.clientY - r.top}px`);
      }
      if (!frame) frame = requestAnimationFrame(follow);
    },
    { passive: true },
  );
  function hideRing() {
    tracking = false;
    ring.classList.remove('active');
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }
  document.documentElement.addEventListener('pointerleave', hideRing);
  window.addEventListener('blur', hideRing);
  reduce.addEventListener?.('change', hideRing);
  pointer.addEventListener?.('change', hideRing);
  // Stagger only visible cards and headings. Content stays available if motion is disabled.
  const selected =
    '.arch-copy, .engineering-panel, .activity-header, .activity-body, .section-head, .project-controls, .project-results, .project, .timeline-entry, .education, .stack-controls, .stack-card, .github-profile, .repo, .outdoors-copy, .outdoors-map, .journal-heading, .journal-empty, .trail-record, .contact-box';
  const observer =
    'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (e.isIntersecting) {
                e.target.classList.add('motion-in');
                observer.unobserve(e.target);
              }
            }
          },
          { threshold: 0.06, rootMargin: '0px 0px 20px 0px' },
        )
      : null;
  function register() {
    document.querySelectorAll(selected).forEach((node, i) => {
      if (node.matches('.project,.stack-card,.repo,.contact-box'))
        node.classList.add('motion-card');
      if (node.dataset.motionReady) return;
      node.dataset.motionReady = '1';
      if (!observer || reduce.matches) return;
      node.style.setProperty('--reveal-delay', `${(i % 3) * 75}ms`);
      node.classList.add('motion-pending');
      observer.observe(node);
    });
  }
  register();
  for (const id of ['projectGrid', 'timeline', 'stackGrid', 'repos', 'trailJournal']) {
    const node = byId(id);
    if (node) new MutationObserver(register).observe(node, { childList: true });
  }
  reduce.addEventListener?.('change', () => {
    if (reduce.matches)
      document.querySelectorAll('.motion-pending').forEach((n) => {
        observer?.unobserve(n);
        n.classList.add('motion-in');
      });
  });
  // Animated headline has a stable layout and a single, static accessible description.
  const phrases = {
    pt: [
      'Redes & conectividade.',
      'Identidade & segurança.',
      'Engenharia de software.',
      'Infraestrutura & operações.',
    ],
    en: [
      'Networks & connectivity.',
      'Identity & security.',
      'Software engineering.',
      'Infrastructure & operations.',
    ],
  };
  let typingTimer = 0,
    sequence = 0,
    heroVisible = true;
  function stopTyping() {
    clearTimeout(typingTimer);
    typingTimer = 0;
  }
  function prepareRole() {
    stopTyping();
    role.innerHTML = t(words.role);
    role.classList.remove('role-animated');
    role.removeAttribute('aria-label');
    if (reduce.matches) return;
    const original = t(words.role),
      accessible = original.replace(/<br\s*\/?\s*>/gi, ' ');
    role.classList.add('role-animated');
    role.innerHTML = `<span class="role-a11y">${accessible}</span><span class="role-reserve" aria-hidden="true">${original}</span><span class="role-visual" aria-hidden="true"><span class="role-content">${original}</span><span class="role-caret" hidden></span></span>`;
    const content = role.querySelector('.role-content'),
      caret = role.querySelector('.role-caret');
    const wordsList = phrases[lang] || phrases.pt;
    const serial = ++sequence;
    function go(fn, ms) {
      typingTimer = setTimeout(() => {
        if (serial === sequence && heroVisible && !document.hidden && !reduce.matches) fn();
      }, ms);
    }
    function typeWord(i) {
      if (i >= wordsList.length) {
        content.classList.remove('typed-accent');
        content.innerHTML = original;
        caret.hidden = true;
        return;
      }
      const word = wordsList[i];
      let n = 0;
      content.textContent = '';
      content.classList.add('typed-accent');
      caret.hidden = false;
      function add() {
        content.textContent = word.slice(0, ++n);
        if (n < word.length) go(add, 37);
        else {
          caret.hidden = true;
          go(() => typeWord(i + 1), 2400);
        }
      }
      add();
    }
    if (heroVisible && !document.hidden) go(() => typeWord(0), 2200);
  }
  if ('IntersectionObserver' in window)
    new IntersectionObserver(
      ([e]) => {
        if (heroVisible !== e.isIntersecting) {
          heroVisible = e.isIntersecting;
          stopTyping();
          if (heroVisible) prepareRole();
        }
      },
      { threshold: 0.05 },
    ).observe(hero);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopTyping();
    else if (heroVisible) prepareRole();
  });
  reduce.addEventListener?.('change', prepareRole);
  // Scroll-to-top and smooth navigation respect OS motion settings.
  let topFrame = 0,
    topHide = 0;
  function syncTop() {
    topFrame = 0;
    const show = scrollY > Math.max(430, innerHeight * 0.62);
    if (show) {
      clearTimeout(topHide);
      topButton.hidden = false;
      requestAnimationFrame(() => topButton.classList.add('shown'));
    } else if (!topButton.hidden) {
      topButton.classList.remove('shown');
      clearTimeout(topHide);
      topHide = setTimeout(() => {
        if (!topButton.classList.contains('shown')) topButton.hidden = true;
      }, 260);
    }
  }
  window.addEventListener(
    'scroll',
    () => {
      if (!topFrame) topFrame = requestAnimationFrame(syncTop);
    },
    { passive: true },
  );
  syncTop();
  topButton.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduce.matches ? 'instant' : 'smooth' });
    document.querySelector('.brand').focus({ preventScroll: true });
  });
  // Animate only actual contribution metrics, not invented portfolio statistics.
  let metricVisible = false;
  const animated = new WeakMap();
  const metrics = [byId('contributionTotal'), byId('contributionDays')];
  function count(node) {
    if (!metricVisible || reduce.matches) return;
    const value = node.textContent.trim();
    if (!/^\d[\d,.\s]*$/.test(value) || node.firstElementChild) return;
    if (animated.get(node) === value) return;
    animated.set(node, value);
    const goal = Number(value.replace(/[^0-9]/g, ''));
    if (!Number.isSafeInteger(goal) || goal === 0) return;
    const span = document.createElement('span');
    span.setAttribute('aria-hidden', 'true');
    node.setAttribute('aria-label', value);
    node.replaceChildren(span);
    let start = 0;
    function step(now) {
      if (!span.isConnected) return;
      if (!start) start = now;
      const progress = Math.min(1, (now - start) / 620);
      span.textContent = Math.round(goal * (1 - Math.pow(1 - progress, 3))).toLocaleString(
        lang === 'pt' ? 'pt-BR' : 'en-US',
      );
      if (progress < 1) requestAnimationFrame(step);
      else span.textContent = value;
    }
    requestAnimationFrame(step);
  }
  for (const node of metrics) {
    new MutationObserver(() => {
      if (!node.firstElementChild) {
        node.removeAttribute('aria-label');
        count(node);
      }
    }).observe(node, { childList: true });
  }
  if ('IntersectionObserver' in window)
    new IntersectionObserver(
      ([e], o) => {
        if (e.isIntersecting) {
          metricVisible = true;
          metrics.forEach(count);
          o.disconnect();
        }
      },
      { threshold: 0.15 },
    ).observe(document.querySelector('.activity-body'));
  const previousRender = render;
  render = function () {
    previousRender();
    labelControls();
    prepareRole();
    register();
  };
  document
    .querySelectorAll('[data-t="motionExplore"],[data-t="motionExploreDesc"]')
    .forEach((n) => (n.textContent = t(words[n.dataset.t])));
  labelControls();
  prepareRole();
})();

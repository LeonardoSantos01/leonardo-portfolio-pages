/* An editorial system for Leonardo Santos. The live diagram is drawn from the
   visible domain controls, not decorative animation or simulated telemetry. */
(() => {
  const root = document.documentElement,
    canvas = el('signalCanvas'),
    map = el('engMap');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ctx = canvas.getContext('2d');
  let paused = false;
  try {
    paused = localStorage.getItem('ls-motion') === 'paused';
  } catch {}
  const motionOn = () => !paused && !reduced.matches;
  let width = 0,
    height = 0,
    segments = [],
    line = '',
    signal = '',
    frame = 0,
    inView = true;
  Object.assign(words, {
    location: p('Rio de Janeiro, Brasil', 'Rio de Janeiro, Brazil'),
    role: p(
      'Infraestrutura, segurança<br>e desenvolvimento de software.',
      'Infrastructure, security<br>and software development.',
    ),
    intro: p(
      'Atuo em operações de TI, redes corporativas e identidade. Desenvolvo projetos que unem minha experiência em infraestrutura ao estudo de engenharia de software.',
      'I work in IT operations, enterprise networking and identity. My projects connect infrastructure experience with the study of software engineering.',
    ),
    selected: p(
      'Projetos selecionados<span class="accent">.</span>',
      'Selected work<span class="accent">.</span>',
    ),
    projectIntro: p(
      'Projetos corporativos, laboratórios e software. Cada estudo de caso apresenta o contexto, a arquitetura e as tecnologias.',
      'Enterprise projects, labs and software. Each case study presents context, architecture and technology.',
    ),
    careerIntro: p(
      'Experiência em suporte, administração de ambientes e continuidade de serviços de TI.',
      'Experience in support, infrastructure administration and IT service continuity.',
    ),
    stackIntro: p(
      'Ferramentas que utilizei em ambientes profissionais e tecnologias que exploro em projetos e estudos.',
      'Tools I have used professionally and technologies I explore in projects and studies.',
    ),
    contactTitle: p(
      'Vamos conversar<span class="accent">.</span>',
      'Let’s talk<span class="accent">.</span>',
    ),
    outdoorsText: p(
      'Sou trilheiro e pratico montanhismo. Fora das telas, encontro nas travessias uma forma de explorar, aprender e conviver com a natureza.',
      'I hike and practice mountaineering. Away from screens, trails are a way to explore, learn and spend time in nature.',
    ),
    journalEmpty: p('Diário de trilhas', 'Trail journal'),
    journalEmptyDescription: p(
      'Fotografias e relatos das minhas próprias expedições, em breve.',
      'Photographs and stories from my own expeditions, coming soon.',
    ),
  });
  function measure() {
    if (!ctx) return;
    const bounds = map.getBoundingClientRect(),
      processor = map.querySelector('.processor').getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    width = bounds.width;
    height = bounds.height;
    const scale = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    const css = getComputedStyle(root);
    line = css.getPropertyValue('--line').trim();
    signal = css.getPropertyValue('--signal').trim();
    segments = [...map.querySelectorAll('[data-arch]')].map((node) => {
      const b = node.getBoundingClientRect(),
        x = processor.right - bounds.left,
        y = processor.top + processor.height / 2 - bounds.top;
      const endX = b.left - bounds.left,
        endY = b.top + b.height / 2 - bounds.top,
        delta = endX - x;
      return { node, x, y, endX, endY, c1: x + delta * 0.52, c2: endX - delta * 0.52 };
    });
  }
  function point(s, t) {
    const q = 1 - t;
    return [
      q * q * q * s.x + 3 * q * q * t * s.c1 + 3 * q * t * t * s.c2 + t * t * t * s.endX,
      q * q * q * s.y + 3 * q * q * t * s.y + 3 * q * t * t * s.endY + t * t * t * s.endY,
    ];
  }
  function draw(now) {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    for (const s of segments) {
      const chosen = s.node.getAttribute('aria-pressed') === 'true';
      ctx.strokeStyle = chosen ? signal : line;
      ctx.lineWidth = chosen ? 1.3 : 1;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.bezierCurveTo(s.c1, s.y, s.c2, s.endY, s.endX, s.endY);
      ctx.stroke();
      ctx.fillStyle = chosen ? signal : line;
      ctx.beginPath();
      ctx.arc(s.endX, s.endY, chosen ? 3 : 2, 0, Math.PI * 2);
      ctx.fill();
      if (chosen && motionOn()) {
        const t = (now / 2400) % 1,
          pt = point(s, t);
        ctx.globalAlpha = 0.2;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 5.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  function tick(now) {
    frame = 0;
    draw(now);
    if (motionOn() && inView && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function redraw() {
    measure();
    draw(performance.now());
    if (!frame && motionOn() && inView && !document.hidden) frame = requestAnimationFrame(tick);
  }
  function updateLabels() {
    const light = root.dataset.theme === 'light';
    const motion = el('motionToggle');
    motion.hidden = reduced.matches;
    motion.textContent = paused
      ? t(p('Retomar animação', 'Resume animation'))
      : t(p('Pausar animação', 'Pause animation'));
    const label = light
      ? t(p('Ativar tema escuro', 'Switch to dark theme'))
      : t(p('Ativar tema claro', 'Switch to light theme'));
    el('themeSwitch').setAttribute('aria-label', label);
    el('themeSwitch').title = label;
    el('themeSwitch').setAttribute('aria-pressed', String(light));
    const top = t(p('Voltar ao topo', 'Back to top'));
    el('backTop').title = top;
    el('backTop').setAttribute('aria-label', top);
  }
  function setTheme(value) {
    root.dataset.theme = value;
    try {
      localStorage.setItem('ls-theme', value);
    } catch {}
    document.querySelector('meta[name=theme-color]').content =
      value === 'light' ? '#f1efe9' : '#111314';
    updateLabels();
    redraw();
  }
  let theme = 'dark';
  try {
    theme = localStorage.getItem('ls-theme') === 'light' ? 'light' : 'dark';
  } catch {}
  setTheme(theme);
  el('themeSwitch').addEventListener('click', () =>
    setTheme(root.dataset.theme === 'light' ? 'dark' : 'light'),
  );
  el('motionToggle').addEventListener('click', () => {
    paused = !paused;
    try {
      localStorage.setItem('ls-motion', paused ? 'paused' : 'playing');
    } catch {}
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    updateLabels();
    redraw();
  });
  el('backTop').addEventListener('click', () =>
    scrollTo({ top: 0, behavior: reduced.matches ? 'instant' : 'smooth' }),
  );
  function updateTop() {
    el('backTop').hidden = scrollY < 600;
  }
  addEventListener('scroll', updateTop, { passive: true });
  updateTop();
  const prior = render;
  render = function () {
    prior();
    updateLabels();
    requestAnimationFrame(redraw);
  };
  map.addEventListener('click', () => requestAnimationFrame(redraw));
  if (window.ResizeObserver) new ResizeObserver(redraw).observe(map);
  else addEventListener('resize', redraw);
  if (window.IntersectionObserver)
    new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      if (inView) redraw();
      else if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }).observe(map);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    } else redraw();
  });
  reduced.addEventListener?.('change', () => {
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    updateLabels();
    redraw();
  });
  document.fonts?.ready.then(redraw);
  render();
})();

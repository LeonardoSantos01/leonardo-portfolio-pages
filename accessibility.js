/* Accessible text sizing, day-by-day contribution navigation and localized labels. */
(() => {
  const root = document.documentElement,
    size = el('textSize'),
    grid = el('heatmap'),
    prev = el('graphPrevDay'),
    next = el('graphNextDay');
  Object.assign(words, {
    graphNavHelp: p(
      'Use as setas do teclado ou os botões para consultar cada dia.',
      'Use the arrow keys or buttons to inspect each day.',
    ),
  });
  let large = false;
  try {
    large = localStorage.getItem('ls-text-size') === 'large';
  } catch {}
  const label = (node, value) => {
    node.setAttribute('aria-label', value);
    node.title = value;
  };
  function updateSize() {
    root.dataset.text = large ? 'large' : 'normal';
    size.textContent = large ? 'A−' : 'A+';
    size.setAttribute('aria-pressed', String(large));
    label(
      size,
      t(
        large
          ? p('Restaurar tamanho do texto', 'Restore text size')
          : p('Ampliar texto', 'Enlarge text'),
      ),
    );
  }
  size.addEventListener('click', () => {
    large = !large;
    try {
      localStorage.setItem('ls-text-size', large ? 'large' : 'normal');
    } catch {}
    updateSize();
  });
  function days() {
    return [...grid.querySelectorAll('button[data-date]')];
  }
  function syncGraph() {
    const list = days(),
      i = list.findIndex((x) => x.getAttribute('aria-current') === 'true');
    prev.setAttribute('aria-disabled', String(i <= 0));
    next.setAttribute('aria-disabled', String(i < 0 || i >= list.length - 1));
  }
  function move(delta) {
    const list = days(),
      i = list.findIndex((x) => x.getAttribute('aria-current') === 'true'),
      target = list[i + delta];
    if (i >= 0 && target) {
      pickHeat(target);
      target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
      syncGraph();
    }
  }
  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  new MutationObserver(syncGraph).observe(grid, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['aria-current'],
  });
  function updateLabels() {
    updateSize();
    label(prev, t(p('Dia anterior', 'Previous day')));
    label(next, t(p('Próximo dia', 'Next day')));
    el('nav').setAttribute('aria-label', t(p('Navegação principal', 'Main navigation')));
    el('heatmap').setAttribute('aria-label', t(p('Contribuições diárias', 'Daily contributions')));
    el('contributionYears').setAttribute('aria-label', t(p('Selecionar ano', 'Select year')));
    document
      .querySelector('.heatmap-scroll')
      .setAttribute('aria-label', t(p('Calendário de contribuições', 'Contribution calendar')));
    el('menu').setAttribute(
      'aria-label',
      t(
        el('menu').getAttribute('aria-expanded') === 'true'
          ? p('Fechar menu', 'Close menu')
          : p('Abrir menu', 'Open menu'),
      ),
    );
    syncGraph();
  }
  const original = render;
  render = function () {
    original();
    updateLabels();
  };
  const detailRender = renderDetail;
  renderDetail = function () {
    detailRender();
    const heading = el('detailContent').querySelector('h2');
    if (heading) {
      heading.id = 'caseTitle';
      el('detail').setAttribute('aria-labelledby', 'caseTitle');
    }
    el('stageInfo')?.setAttribute('aria-live', 'polite');
  };
  new MutationObserver(updateLabels).observe(el('menu'), {
    attributes: true,
    attributeFilter: ['aria-expanded'],
  });
  el('nav').addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && matchMedia('(max-width:1150px)').matches) {
      const target = document.querySelector(a.hash);
      if (target) {
        target.setAttribute('tabindex', '-1');
        requestAnimationFrame(() => target.focus({ preventScroll: true }));
      }
    }
  });
  render();
})();

/* Monthly contribution calendar for narrow screens. The annual grid remains
   the source of dates, counts, selection and keyboard/day controls. */
(() => {
  const annual = el('heatmap'),
    host = document.querySelector('.heatmap-scroll');
  if (!annual || !host) return;
  const mobile = document.createElement('section');
  mobile.className = 'mobile-contributions';
  mobile.hidden = true;
  mobile.innerHTML =
    '<div class="mobile-month-nav"><button type="button" class="month-prev">‹</button><strong class="mobile-month-title" aria-live="polite"></strong><button type="button" class="month-next">›</button></div><div class="mobile-weekdays" aria-hidden="true"></div><div class="mobile-month-grid" role="group"></div>';
  host.before(mobile);
  const prev = mobile.querySelector('.month-prev'),
    next = mobile.querySelector('.month-next'),
    title = mobile.querySelector('.mobile-month-title'),
    weekdays = mobile.querySelector('.mobile-weekdays'),
    grid = mobile.querySelector('.mobile-month-grid'),
    narrow = matchMedia('(max-width:700px)');
  let rendered = '';
  const all = () => [...annual.querySelectorAll('button[data-date]')];
  function select(date) {
    const b = annual.querySelector('[data-date="' + date + '"]');
    if (b) {
      pickHeat(b);
      sync();
    }
  }
  function sync() {
    const days = all(),
      current = days.find((b) => b.getAttribute('aria-current') === 'true') || days[0];
    mobile.hidden = !current;
    if (!current) return;
    const date = current.dataset.date,
      month = date.slice(0, 7),
      locale = lang === 'pt' ? 'pt-BR' : 'en-US';
    const months = [...new Set(days.map((b) => b.dataset.date.slice(0, 7)))],
      mi = months.indexOf(month);
    prev.disabled = mi <= 0;
    next.disabled = mi >= months.length - 1;
    prev.setAttribute('aria-label', t(p('Mês anterior', 'Previous month')));
    next.setAttribute('aria-label', t(p('Próximo mês', 'Next month')));
    const monthDays = days.filter((b) => b.dataset.date.startsWith(month));
    const signature =
      month +
      '|' +
      locale +
      '|' +
      monthDays.map((b) => b.dataset.date + ':' + b.className + ':' + b.title).join(',');
    if (signature !== rendered) {
      rendered = signature;
      const first = new Date(month + '-01T12:00:00Z');
      title.textContent = new Intl.DateTimeFormat(locale, {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(first);
      const weekdayFmt = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' });
      weekdays.innerHTML = Array.from(
        { length: 7 },
        (_, i) =>
          '<span>' +
          escapeHtml(weekdayFmt.format(new Date(Date.UTC(2024, 0, 1 + i, 12))).replace('.', '')) +
          '</span>',
      ).join('');
      grid.setAttribute('aria-label', t(p('Dias do mês', 'Days of the month')));
      const offset = (first.getUTCDay() + 6) % 7;
      grid.innerHTML =
        '<span aria-hidden="true" class="mobile-day-empty"></span>'.repeat(offset) +
        monthDays
          .map((b) => {
            const day = Number(b.dataset.date.slice(-2));
            return (
              '<button type="button" class="mobile-day" data-level="' +
              (b.className.match(/lv[0-4]/)?.[0] || 'lv0') +
              '" data-mobile-date="' +
              b.dataset.date +
              '" aria-label="' +
              escapeHtml(b.getAttribute('aria-label') || b.title) +
              '"><span>' +
              day +
              '</span><i aria-hidden="true"></i></button>'
            );
          })
          .join('');
    }
    grid.querySelectorAll('[data-mobile-date]').forEach((b) => {
      if (b.dataset.mobileDate === date) b.setAttribute('aria-current', 'date');
      else b.removeAttribute('aria-current');
    });
  }
  function moveMonth(delta) {
    const days = all(),
      current = days.find((b) => b.getAttribute('aria-current') === 'true');
    if (!current) return;
    const months = [...new Set(days.map((b) => b.dataset.date.slice(0, 7)))];
    const target = months[months.indexOf(current.dataset.date.slice(0, 7)) + delta];
    if (!target) return;
    const candidates = days.filter((b) => b.dataset.date.startsWith(target)),
      day = Number(current.dataset.date.slice(-2));
    const best =
      candidates.find((b) => Number(b.dataset.date.slice(-2)) === day) ||
      candidates[candidates.length - 1];
    if (best) select(best.dataset.date);
  }
  prev.addEventListener('click', () => moveMonth(-1));
  next.addEventListener('click', () => moveMonth(1));
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mobile-date]');
    if (b) select(b.dataset.mobileDate);
  });
  grid.addEventListener('keydown', (e) => {
    const b = e.target.closest('[data-mobile-date]'),
      delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (!b || delta === undefined) return;
    const days = all(),
      index = days.findIndex((d) => d.dataset.date === b.dataset.mobileDate),
      target = days[index + delta];
    if (target) {
      e.preventDefault();
      select(target.dataset.date);
      grid.querySelector('[data-mobile-date="' + target.dataset.date + '"]')?.focus();
    }
  });
  let scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      sync();
    });
  }
  new MutationObserver(schedule).observe(annual, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['aria-current'],
  });
  narrow.addEventListener('change', schedule);
  sync();
})();

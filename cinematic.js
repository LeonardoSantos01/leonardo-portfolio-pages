/* Portfolio v3 — cinematic presentation, accessible domain and project exploration. */
Object.assign(words, {
  skip: p('Pular para conteúdo', 'Skip to content'),
  currentRole: p('Analista de Service Desk · Positivo S+', 'Service Desk Analyst · Positivo S+'),
  currentScope: p('Infraestrutura e operações de TI', 'IT infrastructure and operations'),
  discover: p('Conheça minha atuação', 'Explore my work'),
  areas: p('ÁREAS DE ATUAÇÃO', 'AREAS OF PRACTICE'),
  archHeading: p(
    'Da infraestrutura<br>ao software<span class="accent">.</span>',
    'From infrastructure<br>to software<span class="accent">.</span>',
  ),
  archIntro: p(
    'Minha experiência conecta diferentes camadas de tecnologia: redes, operações, identidade e desenvolvimento. Selecione uma área para explorar.',
    'My experience connects different layers of technology: networks, operations, identity and development. Select an area to explore.',
  ),
  systemArchitecture: p('ÁREAS DE ATUAÇÃO', 'AREAS OF PRACTICE'),
  concept: p('Selecione uma área', 'Choose an area'),
  contributionsLabel: p('contribuições no ano', 'contributions in selected year'),
});
paths.search = '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>';
document.querySelectorAll('[data-symbol=search]').forEach((e) => (e.innerHTML = svgIcon('search')));
const domainButtons = [...document.querySelectorAll('[data-domain]')];
const baseArchRender = renderArch;
renderArch = function () {
  baseArchRender();
  domainButtons.forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.domain === selectedArch)),
  );
};
domainButtons.forEach((b) =>
  b.addEventListener('click', () => {
    selectedArch = b.dataset.domain;
    renderArch();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      el('chipIcon').animate(
        [
          { opacity: 0.25, transform: 'scale(.9)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        { duration: 240, easing: 'ease-out' },
      );
  }),
);
const nodeIcons = {
  '365scores': ['globe', 'network', 'wifi', 'monitor'],
  network: ['globe', 'network', 'wifi', 'monitor'],
  migration: ['server', 'workflow', 'server'],
  identity: ['users', 'entra', 'microsoft365'],
  finance: ['angular', 'spring', 'postgresql'],
  web: ['code', 'github', 'cloud'],
  lab: ['kali', 'virtualbox', 'monitor'],
  home: ['debian', 'docker', 'chart'],
};
const localIconNames = new Set([
  'azure',
  'entra',
  'microsoft365',
  'angular',
  'spring',
  'postgresql',
  'github',
  'kali',
  'virtualbox',
  'debian',
  'docker',
]);
function nodeIcon(item, i) {
  const k = nodeIcons[item.id]?.[i] || 'workflow';
  return localIconNames.has(k)
    ? '<img src="icons/' + k + '.svg" alt="" loading="lazy">'
    : svgIcon(k);
}
diagram = function (item) {
  return (
    '<div class="diagram ' +
    (item.theme || '') +
    '" role="img" aria-label="' +
    escapeHtml(t(p('Diagrama conceitual', 'Conceptual diagram'))) +
    ': ' +
    escapeHtml(item.nodes.map((n) => t(n[1])).join(' / ')) +
    '"><span class="diagram-label">' +
    t(p('ARQUITETURA CONCEITUAL', 'CONCEPTUAL ARCHITECTURE')) +
    '</span>' +
    item.nodes
      .map(
        (n, i) =>
          '<div class="flow-node"><strong>' +
          nodeIcon(item, i) +
          '</strong><span>' +
          escapeHtml(t(n[1])) +
          '</span></div>',
      )
      .join('<span class="wire"></span>') +
    '</div>'
  );
};
window.interactiveDiagram = function (item) {
  return (
    '<div class="diagram ' +
    (item.theme || '') +
    '"><span class="diagram-label">' +
    t(
      p('ARQUITETURA CONCEITUAL · SELECIONE UMA ETAPA', 'CONCEPTUAL ARCHITECTURE · SELECT A STAGE'),
    ) +
    '</span>' +
    item.nodes
      .map(
        (n, i) =>
          '<button type="button" class="flow-node interactive-stage" data-stage="' +
          i +
          '" aria-pressed="' +
          (i === 0) +
          '"><strong>' +
          nodeIcon(item, i) +
          '</strong><span>' +
          escapeHtml(t(n[1])) +
          '</span></button>',
      )
      .join('<span class="wire"></span>') +
    '</div><div class="stage-detail" id="stageInfo" aria-live="polite">' +
    escapeHtml(
      t(
        stageNotes[item.id]?.[0] ||
          p('Selecione uma etapa para explorar.', 'Select a stage to explore.'),
      ),
    ) +
    '</div>'
  );
};
const search = el('projectSearch');
const normalize = (s) =>
  String(s)
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
renderProjects = function () {
  const query = normalize(search.value.trim());
  el('filters').innerHTML = Object.entries(categories)
    .map(
      ([k, v]) =>
        '<button class="filter ' +
        (filter === k ? 'active' : '') +
        '" data-filter="' +
        k +
        '" aria-pressed="' +
        (filter === k) +
        '">' +
        t(v) +
        '</button>',
    )
    .join('');
  const list = projects.filter(
    (x) =>
      (filter === 'all' || x.category === filter) &&
      (!query ||
        normalize(
          [
            t(x.title),
            typeof x.title === 'string' ? x.title : x.title.pt,
            typeof x.title === 'string' ? x.title : x.title.en,
            x.description.pt,
            x.description.en,
            ...x.skills,
          ].join(' '),
        ).includes(query)),
  );
  el('projectCount').textContent =
    list.length +
    ' ' +
    t(
      list.length === 1
        ? p('projeto encontrado', 'project found')
        : p('projetos encontrados', 'projects found'),
    );
  el('projectGrid').innerHTML = list.length
    ? list
        .map(
          (x) =>
            '<article class="project ' +
            (x.feature && filter === 'all' && !query ? 'feature' : '') +
            '">' +
            diagram(x) +
            '<div class="project-body">' +
            label(x) +
            '<h3>' +
            t(x.title) +
            '</h3><p>' +
            t(x.description) +
            '</p>' +
            skillList(x.skills) +
            '<button class="details" type="button" data-project="' +
            x.id +
            '">' +
            t(p('Ver estudo de caso', 'View case study')) +
            '</button></div></article>',
        )
        .join('')
    : '<div class="empty-projects"><h3>' +
      t(p('Nenhum projeto encontrado', 'No projects found')) +
      '</h3><p>' +
      t(
        p(
          'Tente outra tecnologia ou limpe os filtros.',
          'Try another technology or clear the filters.',
        ),
      ) +
      '</p><button class="secondary" id="clearProjects" type="button">' +
      t(p('Limpar filtros', 'Clear filters')) +
      '</button></div>';
};
search.addEventListener('input', () => renderProjects());
el('projectGrid').addEventListener('click', (e) => {
  if (e.target.closest('#clearProjects')) {
    filter = 'all';
    search.value = '';
    renderProjects();
    search.focus();
  }
});
const baseRender = render;
render = function () {
  baseRender();
  const placeholder = t(p('Buscar projetos ou tecnologias', 'Search projects or technologies'));
  search.placeholder = placeholder;
  search.setAttribute('aria-label', placeholder);
  document.querySelector('.domain-picker')?.setAttribute('aria-label', t(words.areas));
  domainButtons.forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.domain === selectedArch)),
  );
};
const navAnchors = [...document.querySelectorAll('#nav a[href^="#"]')];
const navSections = navAnchors
  .map((a) => ({
    a,
    s:
      a.hash === '#home'
        ? document.querySelector('.cinematic-hero')
        : document.querySelector(a.hash),
  }))
  .filter((x) => x.s);
navSections.push({ a: navAnchors.find((a) => a.hash === '#activity'), s: el('github') });
let queued = false;
function track() {
  queued = false;
  const y = window.innerHeight * 0.28;
  let active = navSections[0];
  for (const x of [...navSections].sort(
    (a, b) => a.s.getBoundingClientRect().top - b.s.getBoundingClientRect().top,
  )) {
    if (x.s.getBoundingClientRect().top <= y) active = x;
  }
  navAnchors.forEach((a) => {
    a.classList.toggle('active', a === active?.a);
    if (a === active?.a) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener(
  'scroll',
  () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(track);
    }
  },
  { passive: true },
);
window.addEventListener('resize', track);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && el('nav').classList.contains('open')) {
    el('nav').classList.remove('open');
    el('menu').setAttribute('aria-expanded', 'false');
    el('menu').focus();
  }
});
render();
track();

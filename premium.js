/* Engineering interface enhancement. Public GitHub calendar captured directly
 * from GitHub's rendered contribution calendar; no synthetic activity. */
const paths = {
  server:
    '<rect x="3" y="3" width="18" height="8" rx="2"/><rect x="3" y="13" width="18" height="8" rx="2"/><path d="M7 7h.01M7 17h.01M11 7h6M11 17h6"/>',
  network:
    '<rect x="9" y="2" width="6" height="6" rx="1"/><rect x="2" y="16" width="6" height="6" rx="1"/><rect x="16" y="16" width="6" height="6" rx="1"/><path d="M12 8v4M5 16v-4h14v4"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  code: '<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 4l-4 16"/>',
  cloud:
    '<path d="M20 16a4 4 0 0 0-1.2-7.8A7 7 0 0 0 5.3 10 3 3 0 0 0 6 16h14Z"/><path d="M10 20h4"/>',
  users:
    '<circle cx="9" cy="7" r="3"/><path d="M2 21v-3a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v3M17 4a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v3"/>',
  key: '<circle cx="8" cy="15" r="5"/><path d="m12 11 8-8 2 2-2 2 2 2-2 2-2-2-4 4"/>',
  monitor: '<rect x="3" y="3" width="18" height="13" rx="2"/><path d="M12 16v5M7 21h10"/>',
  database:
    '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v7c0 2 3.5 3 8 3s8-1 8-3V5M4 12v7c0 2 3.5 3 8 3s8-1 8-3v-7"/>',
  workflow:
    '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M7 10v8h7m4-4V6h-8"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18m0-18a15 15 0 0 0 0 18"/>',
  wifi: '<path d="M2 8a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0m-11 4a5 5 0 0 1 8 0m-4 4h.01"/>',
  file: '<path d="M7 2h7l5 5v15H7zM14 2v6h5M10 12h6m-6 4h6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  chart: '<path d="M3 3v18h18M7 16l4-5 3 2 6-7"/>',
  terminal: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3m6 0h4"/>',
  github:
    '<path fill="currentColor" stroke="none" d="M12 .9a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.12.68-3.78-1.33-3.78-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.49-.28-5.11-1.25-5.11-5.54 0-1.22.44-2.21 1.15-3-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.14-1.45 3.07-1.15 3.07-1.15.61 1.54.23 2.68.11 2.96.72.79 1.15 1.78 1.15 3 0 4.3-2.63 5.25-5.14 5.53.4.35.76 1.03.76 2.08v3.1c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .9Z"/>',
};
// Concepts and protocols don't have vendor logos: use specific technical symbols.
Object.assign(paths, {
  policy: '<path d="M6 3h12v18H6zM9 7h6M9 11h6M9 15h3"/><path d="m14 17 1 1 3-3"/>',
  headset:
    '<path d="M3 14v-3a9 9 0 0 1 18 0v3M3 14v3a2 2 0 0 0 2 2h2v-8H5a2 2 0 0 0-2 2m18 1v3a2 2 0 0 1-2 2h-2v-8h2a2 2 0 0 1 2 2m-3 6v1c0 1-1 2-3 2h-3"/>',
  switch:
    '<rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 11h2v2H6zm5 0h2v2h-2zm5 0h2v2h-2z"/>',
  fiber: '<path d="m3 16 8-8m-5 11 8-8M11 8l-2-2 4-4 2 2m-1 7 2 2 4-4-2-2M5 20l-1 1M19 4l2-2"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/>',
  mfa: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="m9 11 2 2 4-4m-4 9h2"/>',
});
const svgIcon = (n) =>
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  (paths[n] || paths.workflow) +
  '</svg>';
const skillIcons = {
  'Windows Server': 'windows',
  Windows: 'windows',
  Linux: 'linux',
  Debian: 'debian',
  Java: 'java',
  'Java 21': 'java',
  'Spring Boot': 'spring',
  Angular: 'angular',
  TypeScript: 'typescript',
  PostgreSQL: 'postgresql',
  Git: 'git',
  GitHub: 'github',
  Docker: 'docker',
  Terraform: 'terraform',
  Grafana: 'grafana',
  Python: 'python',
  PowerShell: 'powershell',
  HTML: 'html',
  CSS: 'css',
  JavaScript: 'javascript',
  Cloudflare: 'cloudflare',
  Azure: 'azure',
  'Kali Linux': 'kali',
  Portainer: 'portainer',
  Nginx: 'nginx',
  MySQL: 'mysql',
  React: 'react',
  'Node.js': 'nodejs',
  Laravel: 'laravel',
  UniFi: 'ubiquiti',
  'Ubiquiti UniFi': 'ubiquiti',
  TeamViewer: 'teamviewer',
  VirtualBox: 'virtualbox',
  Netlify: 'netlify',
  Vercel: 'vercel',
  'Hostinger VPS': 'hostinger',
  'Pi-hole': 'pihole',
  'Uptime Kuma': 'uptimekuma',
  Vaultwarden: 'vaultwarden',
  'Cisco Networking Academy': 'cisco',
  'Active Directory': 'windows',
  'Entra ID': 'entra',
  'Microsoft Entra ID': 'entra',
  'Microsoft 365': 'microsoft365',
  Teams: 'teams',
  Outlook: 'outlook',
  OneDrive: 'onedrive',
  SharePoint: 'sharepoint',
  'Power BI': 'powerbi',
  ServiceNow: 'servicenow',
  Netskope: 'netskope',
  Proxmox: 'proxmox',
  WireGuard: 'wireguard',
  Zabbix: 'zabbix',
  ChatGPT: 'chatgpt',
  'OpenAI Codex': 'codex',
  Claude: 'claude',
  DeepSeek: 'deepseek',
};
const semantic = {
  'Active Directory': 'users',
  GPO: 'policy',
  DNS: 'globe',
  ITSM: 'headset',
  'IT Operations': 'server',
  Switching: 'switch',
  Networking: 'network',
  'Wi-Fi': 'wifi',
  Fiber: 'fiber',
  VPN: 'lock',
  IAM: 'key',
  MFA: 'mfa',
  NTFS: 'file',
  'Security Fundamentals': 'shield',
  'Microsoft 365': 'cloud',
  Teams: 'users',
  Outlook: 'mail',
  OneDrive: 'cloud',
  SharePoint: 'file',
  Zabbix: 'chart',
  'Hostinger VPS': 'cloud',
  'AWS (avaliação)': 'cloud',
  'AWS (evaluation)': 'cloud',
};
window.skillIconHTML = (s) => {
  const n = skillIcons[s];
  return n
    ? '<img class="skill-icon ' +
        (n === 'github' ? 'github-logo' : '') +
        '" src="icons/' +
        n +
        '.svg" alt="" loading="lazy">'
    : '<span class="generic-icon">' + svgIcon(semantic[s] || 'workflow') + '</span>';
};
// Use only local, verified icons; assets not present use the conceptual fallback automatically.
const arch = {
  infra: {
    icon: 'INFRA',
    axis: 'ax-tl',
    title: p('Infraestrutura & operações', 'Infrastructure & operations'),
    desc: p(
      'Sustentação de ambientes Windows e Linux, serviços corporativos e gerenciamento de incidentes.',
      'Supporting Windows and Linux environments, enterprise services and incident management.',
    ),
  },
  network: {
    icon: 'NET',
    axis: 'ax-tr',
    title: p('Arquitetura de redes', 'Network architecture'),
    desc: p(
      'Experiência em planejamento e implantação de conectividade, equipamentos UniFi e redes corporativas.',
      'Experience planning and deploying connectivity, UniFi devices and enterprise networks.',
    ),
  },
  security: {
    icon: 'IAM',
    axis: 'ax-bl',
    title: p('Identidade & segurança', 'Identity & security'),
    desc: p(
      'Gestão de acessos e MFA na prática profissional; fundamentos e segurança ofensiva em laboratórios isolados.',
      'Access management and MFA in professional work; security fundamentals and offensive security in isolated labs.',
    ),
  },
  software: {
    icon: 'DEV',
    axis: 'ax-br',
    title: p('Desenvolvimento de software', 'Software development'),
    desc: p(
      'Projetos web e aprendizado contínuo de Java, Spring Boot, Angular e arquitetura de aplicações.',
      'Web projects and continuous learning of Java, Spring Boot, Angular and application architecture.',
    ),
  },
};
Object.assign(words, {
  archInfra: p('Infraestrutura', 'Infrastructure'),
  archNetwork: p('Redes', 'Networks'),
  archSecurity: p('Segurança', 'Security'),
  archSoftware: p('Software', 'Software'),
  archExplore: p('EXPLORE A ARQUITETURA', 'EXPLORE THE ARCHITECTURE'),
  activityLabel: p('ATIVIDADE PÚBLICA', 'PUBLIC ACTIVITY'),
  activityTitle: p(
    'Contribuições<span class="accent">.</span>',
    'Contributions<span class="accent">.</span>',
  ),
  liveProfile: p('Perfil no GitHub', 'GitHub profile'),
  contributionsLabel: p('contribuições no ano', 'contributions this year'),
  activeDays: p('dias com atividade', 'active days'),
  less: p('Menos', 'Less'),
  more: p('Mais', 'More'),
  monday: p('Seg', 'Mon'),
  wednesday: p('Qua', 'Wed'),
  friday: p('Sex', 'Fri'),
  refresh: p('Atualizar', 'Refresh'),
  snapshot: p(
    'Calendário público do GitHub · Captura em 15/12/2026 · Consulte o perfil para dados em tempo real.',
    'Public GitHub calendar · Snapshot from Dec 15, 2026 · Visit the profile for live data.',
  ),
});
let selectedArch = 'infra';
function renderArch() {
  const a = arch[selectedArch];
  el('archTitle').textContent = t(a.title);
  el('archDescription').textContent = t(a.desc);
  el('chipLabel').textContent = a.icon;
  document
    .querySelectorAll('[data-arch]')
    .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.arch === selectedArch)));
  document
    .querySelectorAll('.axis')
    .forEach((x) => x.classList.toggle('active', x.classList.contains(a.axis)));
}
document
  .querySelectorAll('[data-symbol]')
  .forEach((x) => (x.innerHTML = svgIcon(x.dataset.symbol)));
el('engMap').addEventListener('click', (e) => {
  const b = e.target.closest('[data-arch]');
  if (b) {
    selectedArch = b.dataset.arch;
    renderArch();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      el('chipIcon').animate(
        [
          { opacity: 0.3, transform: 'scale(.9)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        { duration: 220, easing: 'ease-out' },
      );
  }
});
stackData.splice(
  0,
  stackData.length,
  {
    kind: 'professional',
    tag: p('EXPERIÊNCIA PROFISSIONAL', 'PROFESSIONAL EXPERIENCE'),
    title: p('Infraestrutura & operações', 'Infrastructure & operations'),
    skills: [
      'Windows Server',
      'Active Directory',
      'GPO',
      'DNS',
      'Linux',
      'ServiceNow',
      'ITSM',
      'TeamViewer',
    ],
  },
  {
    kind: 'professional',
    tag: p('EXPERIÊNCIA PROFISSIONAL', 'PROFESSIONAL EXPERIENCE'),
    title: p('Identidade & colaboração', 'Identity & collaboration'),
    skills: [
      'Microsoft 365',
      'Entra ID',
      'IAM',
      'MFA',
      'NTFS',
      'Teams',
      'Outlook',
      'OneDrive',
      'SharePoint',
    ],
  },
  {
    kind: 'professional',
    tag: p('EXPERIÊNCIA PROFISSIONAL', 'PROFESSIONAL EXPERIENCE'),
    title: p('Redes & hospedagem', 'Networks & hosting'),
    skills: [
      'Ubiquiti UniFi',
      'Switching',
      'Wi-Fi',
      'VPN',
      'WireGuard',
      'Fiber',
      'Hostinger VPS',
      'Nginx',
      'Cloudflare',
      'Debian',
    ],
  },
  {
    kind: 'personal',
    tag: p('PROJETOS WEB & PRÁTICA', 'WEB PROJECTS & PRACTICE'),
    title: p('Desenvolvimento web', 'Web development'),
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'Git',
      'GitHub',
      'React',
      'Laravel',
      'MySQL',
      'Node.js',
      'Vercel',
      'Netlify',
      'Cloudflare',
    ],
  },
  {
    kind: 'personal',
    tag: p('PROJETOS PESSOAIS & ESTUDOS', 'PERSONAL PROJECTS & LEARNING'),
    title: p('Backend & engenharia de software', 'Backend & software engineering'),
    skills: ['Java 21', 'Spring Boot', 'Angular', 'TypeScript', 'PostgreSQL', 'Docker'],
  },
  {
    kind: 'personal',
    tag: p('PROJETOS & PRÁTICA', 'PROJECTS & PRACTICE'),
    title: p('IA generativa & LLMs', 'Generative AI & LLMs'),
    skills: ['ChatGPT', 'OpenAI Codex', 'Claude', 'DeepSeek'],
  },
  {
    kind: 'learning',
    tag: p('LABORATÓRIO & ESTUDOS', 'LAB & LEARNING'),
    title: p('Segurança, DevOps & observabilidade', 'Security, DevOps & observability'),
    skills: [
      'Kali Linux',
      'VirtualBox',
      'Proxmox',
      'Docker',
      'Portainer',
      'Grafana',
      'Zabbix',
      'Pi-hole',
      'Uptime Kuma',
      'Vaultwarden',
      'Terraform',
      'PowerShell',
      'Python',
    ],
  },
);
const originalRender = render;
let calendar = null,
  year = 2026,
  selectedDate = null;
const currentYear = new Date().getFullYear();
const fetchedYears = new Map();
const pendingYears = new Set();
const failedYears = new Set();
const localDate = (d) =>
  new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(d + 'T12:00:00Z'));
function setDay(day) {
  if (!day) return;
  selectedDate = day[0];
  el('graphDay').textContent =
    localDate(day[0]) +
    ' · ' +
    day[1] +
    ' ' +
    (day[1] === 1 ? t(p('contribuição', 'contribution')) : t(p('contribuições', 'contributions')));
  document
    .querySelectorAll('.heat-cell[aria-current="true"]')
    .forEach((x) => x.removeAttribute('aria-current'));
  const selected = el('heatmap').querySelector('[data-date="' + day[0] + '"]');
  if (selected) selected.setAttribute('aria-current', 'true');
}
function renderCalendar() {
  if (!calendar) {
    el('graphDay').textContent = t(p('Carregando calendário…', 'Loading calendar…'));
    return;
  }
  el('contributionYears').innerHTML = [
    ...new Set([...Object.keys(calendar.years), String(currentYear)]),
  ]
    .sort((a, b) => b - a)
    .map(
      (y) =>
        '<button type="button" class="year-btn" data-year="' +
        y +
        '" aria-pressed="' +
        (Number(y) === year) +
        '">' +
        y +
        '</button>',
    )
    .join('');
  const days = calendar.years[String(year)] || [];
  if (!days.length) {
    el('contributionTotal').textContent = '—';
    el('contributionDays').textContent = '—';
    el('heatmap').innerHTML = '';
    el('monthLabels').innerHTML = '';
    el('graphDay').textContent = failedYears.has(year)
      ? t(
          p(
            'Calendário indisponível. Consulte o perfil no GitHub.',
            'Calendar unavailable. Visit GitHub.',
          ),
        )
      : t(p('Buscando calendário…', 'Loading calendar…'));
    renderGraphSource();
    return;
  }
  const total = days.reduce((sum, d) => sum + d[1], 0),
    active = days.filter((d) => d[1] > 0).length;
  el('contributionTotal').textContent = total.toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US');
  el('contributionDays').textContent = active;
  document.querySelector('[data-t=activeDays]').textContent =
    active === 1 ? t(p('dia com atividade', 'active day')) : t(words.activeDays);
  let start = new Date(year + '-01-01T12:00:00Z');
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());
  const index = (d) => Math.round((new Date(d + 'T12:00:00Z') - start) / 86400000);
  const weekCount = Math.ceil((index(year + '-12-31') + 1) / 7);
  el('heatmap').style.gridTemplateColumns = 'repeat(' + weekCount + ', minmax(0,1fr))';
  el('monthLabels').style.gridTemplateColumns = 'repeat(' + weekCount + ', minmax(0,1fr))';
  const months = [];
  for (let m = 0; m < 12; m++) {
    const d = new Date(Date.UTC(year, m, 1, 12));
    months.push(
      '<span style="grid-column:' +
        (Math.floor((d - start) / 86400000 / 7) + 1) +
        '">' +
        new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
          month: 'short',
          timeZone: 'UTC',
        })
          .format(d)
          .replace('.', '') +
        '</span>',
    );
  }
  el('monthLabels').innerHTML = months.join('');
  const selection =
    days.find((d) => d[0] === selectedDate) ||
    [...days].reverse().find((d) => d[1] > 0) ||
    days[days.length - 1];
  el('heatmap').innerHTML = days
    .map((d) => {
      const i = index(d[0]),
        txt =
          localDate(d[0]) +
          ' · ' +
          d[1] +
          ' ' +
          (d[1] === 1
            ? t(p('contribuição', 'contribution'))
            : t(p('contribuições', 'contributions')));
      return (
        '<button class="heat-cell lv' +
        d[2] +
        '" type="button" style="grid-column:' +
        (Math.floor(i / 7) + 1) +
        ';grid-row:' +
        ((i % 7) + 1) +
        '" title="' +
        escapeHtml(txt) +
        '" aria-label="' +
        escapeHtml(txt) +
        '" data-date="' +
        d[0] +
        '" tabindex="' +
        (d[0] === selection[0] ? 0 : -1) +
        '" data-index="' +
        i +
        '"></button>'
      );
    })
    .join('');
  setDay(selection);
  renderGraphSource();
}
function pickHeat(b, focus = false) {
  if (!calendar || !b) return;
  const day = calendar.years[String(year)].find((d) => d[0] === b.dataset.date);
  if (!day) return;
  setDay(day);
  const old = el('heatmap').querySelector('[tabindex="0"]');
  if (old) old.tabIndex = -1;
  b.tabIndex = 0;
  if (focus) b.focus();
}
el('contributionYears').addEventListener('click', (e) => {
  const b = e.target.closest('[data-year]');
  if (b) {
    year = Number(b.dataset.year);
    selectedDate = null;
    renderCalendar();
    el('contributionYears')
      .querySelector('[data-year="' + year + '"]')
      ?.focus();
    requestCalendar(year);
  }
});
el('heatmap').addEventListener('pointerover', (e) => {
  const b = e.target.closest('[data-date]');
  if (b) pickHeat(b);
});
el('heatmap').addEventListener('click', (e) => {
  const b = e.target.closest('[data-date]');
  if (b) pickHeat(b, true);
});
el('heatmap').addEventListener('focusin', (e) => {
  const b = e.target.closest('[data-date]');
  if (b) pickHeat(b);
});
el('heatmap').addEventListener('keydown', (e) => {
  const b = e.target.closest('[data-date]');
  if (!b) return;
  const deltas = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 };
  if (e.key in deltas) {
    e.preventDefault();
    const target = el('heatmap').querySelector(
      '[data-index="' + (Number(b.dataset.index) + deltas[e.key]) + '"]',
    );
    if (target) pickHeat(target, true);
  }
});
render = function () {
  originalRender();
  renderArch();
  renderCalendar();
  el('detail').setAttribute('aria-label', t(p('Estudo de caso', 'Case study')));
};
window.interactiveDiagram = (x) =>
  '<div class="diagram ' +
  (x.theme || '') +
  '"><span class="diagram-label">' +
  t(p('ARQUITETURA CONCEITUAL · SELECIONE UMA ETAPA', 'CONCEPTUAL ARCHITECTURE · SELECT A STAGE')) +
  '</span>' +
  x.nodes
    .map(
      (n, i) =>
        '<button class="flow-node interactive-stage" data-stage="' +
        i +
        '" aria-pressed="' +
        (i === 0) +
        '"><strong>' +
        n[0] +
        '</strong><span>' +
        t(n[1]) +
        '</span></button>',
    )
    .join('<span class="wire"></span>') +
  '</div><div class="stage-detail" id="stageInfo">' +
  t(
    p(
      'Selecione uma etapa para explorar seu papel no diagrama conceitual.',
      'Select a stage to explore its role in the conceptual diagram.',
    ),
  ) +
  '</div>';
const stageNotes = {
  '365scores': [
    p(
      'Gateway: função conceitual de conexão e controle de tráfego entre redes.',
      'Gateway: conceptual role of connecting networks and controlling traffic.',
    ),
    p(
      'Switch PoE: função de distribuição de conectividade cabeada e alimentação dos dispositivos compatíveis.',
      'PoE switch: distributes wired connectivity and power to compatible devices.',
    ),
    p(
      'Access points: função de fornecer acesso à rede sem fio.',
      'Access points: provide wireless network access.',
    ),
    p(
      'Dispositivos: representam genericamente os equipamentos conectados, sem identificar usuários ou ativos.',
      'Devices: generic representation of connected equipment, without identifying users or assets.',
    ),
  ],
  network: [
    p(
      'Gateway: ponto de controle e conexão entre redes.',
      'Gateway: connection and control point between networks.',
    ),
    p(
      'Switch: distribuição da conectividade cabeada e interligação dos dispositivos.',
      'Switch: distribution of wired connectivity and device interconnection.',
    ),
    p(
      'Access point: extensão da conectividade para dispositivos sem fio.',
      'Access point: extends connectivity to wireless devices.',
    ),
    p(
      'Dispositivos: recursos finais que utilizam os serviços da rede.',
      'Devices: endpoints consuming network services.',
    ),
  ],
  migration: [
    p(
      'Origem: inventário, dependências e preparação para desmontagem.',
      'Source: inventory, dependencies and preparation for disassembly.',
    ),
    p(
      'Migração: organização e transporte dos componentes, com planejamento da transição.',
      'Relocation: organizing and moving components, with transition planning.',
    ),
    p(
      'Destino: reinstalação, conectividade e validação dos serviços.',
      'Target: reinstallation, connectivity and service validation.',
    ),
  ],
  identity: [
    p(
      'Usuário: solicita acesso aos recursos necessários para sua atividade.',
      'User: requests access to resources necessary for their work.',
    ),
    p(
      'AD / Entra ID: identidades, grupos e controles dentro do escopo autorizado.',
      'AD / Entra ID: identity, groups and controls within authorized scope.',
    ),
    p(
      'Microsoft 365: acesso às aplicações de produtividade e colaboração.',
      'Microsoft 365: access to productivity and collaboration services.',
    ),
  ],
  finance: [
    p(
      'Angular: interface planejada para consulta de saldo e transações.',
      'Angular: planned interface for balance and transaction queries.',
    ),
    p(
      'Spring Boot: backend Java com endpoints iniciais implementados em memória.',
      'Spring Boot: Java backend with initial in-memory endpoints.',
    ),
    p(
      'PostgreSQL: persistência planejada, ainda não integrada ao protótipo.',
      'PostgreSQL: planned persistence, not yet integrated with the prototype.',
    ),
  ],
  web: [
    p(
      'Web: interface responsiva construída com tecnologias web.',
      'Web: responsive UI built using web technologies.',
    ),
    p(
      'GitHub: versionamento e acompanhamento de alterações.',
      'GitHub: version control and tracking changes.',
    ),
    p(
      'Hosting: publicação das páginas e configurações de hospedagem.',
      'Hosting: page deployment and hosting configuration.',
    ),
  ],
  lab: [
    p(
      'Kali Linux: ambiente de estudo de ferramentas e fundamentos, isolado de sistemas externos.',
      'Kali Linux: environment for studying tools and fundamentals, isolated from external systems.',
    ),
    p(
      'VirtualBox: virtualização e isolamento do ambiente de aprendizado.',
      'VirtualBox: virtualization and isolation of the learning environment.',
    ),
    p(
      'VM de treino: máquina autorizada utilizada para aprendizado e validação controlada.',
      'Training VM: authorized machine used for learning and controlled validation.',
    ),
  ],
  home: [
    p(
      'Debian: sistema base para experimentos de administração Linux.',
      'Debian: base system for Linux administration experiments.',
    ),
    p(
      'Docker: experimentação de serviços e organização em containers.',
      'Docker: experimentation with services and container organization.',
    ),
    p(
      'Monitoramento: exploração de ferramentas de observabilidade, sem garantia de serviço ativo.',
      'Monitoring: exploring observability tools, without claiming live services.',
    ),
  ],
};
el('detailContent').addEventListener('click', (e) => {
  const b = e.target.closest('[data-stage]');
  if (!b || !activeProject) return;
  const i = Number(b.dataset.stage);
  el('detailContent')
    .querySelectorAll('[data-stage]')
    .forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  el('stageInfo').textContent = t(
    stageNotes[activeProject]?.[i] ||
      p('Etapa conceitual da arquitetura.', 'Conceptual architecture stage.'),
  );
});
function renderGraphSource() {
  const busy = pendingYears.has(year),
    fetched = fetchedYears.get(year);
  el('graphRefresh').disabled = busy;
  el('graphRefresh').textContent = busy ? t(p('Atualizando…', 'Refreshing…')) : t(words.refresh);
  if (fetched) {
    const date = new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(fetched);
    el('graphSource').textContent = t(
      p(
        'Consulta pública do GitHub via GitHub Contributions API · Atualizado em ' + date,
        'Public GitHub data via GitHub Contributions API · Updated ' + date,
      ),
    );
  } else if (busy) {
    el('graphSource').textContent = t(
      p(
        'Exibindo captura de 15/12/2026 enquanto consulta a API pública de contribuições.',
        'Showing the Dec 15, 2026 snapshot while loading the public contribution API.',
      ),
    );
  } else if (failedYears.has(year)) {
    el('graphSource').textContent = t(
      p(
        'Atualização indisponível · Captura pública do GitHub de 15/12/2026.',
        'Live update unavailable · Public GitHub snapshot from Dec 15, 2026.',
      ),
    );
  } else el('graphSource').textContent = t(words.snapshot);
}
async function requestCalendar(y, force = false) {
  if (!calendar || pendingYears.has(y) || (!force && fetchedYears.has(y))) return;
  pendingYears.add(y);
  failedYears.delete(y);
  if (y === year) renderGraphSource();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);
  try {
    const r = await fetch(
      'https://github-contributions-api.jogruber.de/v4/LeonardoSantos01?y=' + encodeURIComponent(y),
      {
        signal: controller.signal,
        credentials: 'omit',
        cache: 'no-store',
        referrerPolicy: 'no-referrer',
      },
    );
    if (!r.ok) throw Error('unavailable');
    const data = await r.json();
    if (!Array.isArray(data.contributions) || data.contributions.length < 350)
      throw Error('invalid');
    const dateParts = new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      timeZone: 'America/Sao_Paulo',
    }).formatToParts(new Date());
    const get = (n) => dateParts.find((x) => x.type === n).value;
    const today = get('year') + '-' + get('month') + '-' + get('day');
    const rows = data.contributions
      .filter((d) => typeof d.date === 'string' && d.date.startsWith(y + '-') && d.date <= today)
      .map((d) => [d.date, Number(d.count), Number(d.level)])
      .sort((a, b) => a[0].localeCompare(b[0]));
    if (
      !rows.length ||
      rows.some(
        (d) =>
          !Number.isInteger(d[1]) || d[1] < 0 || !Number.isInteger(d[2]) || d[2] < 0 || d[2] > 4,
      ) ||
      new Set(rows.map((d) => d[0])).size !== rows.length
    )
      throw Error('invalid');
    calendar.years[String(y)] = rows;
    fetchedYears.set(y, new Date());
  } catch {
    failedYears.add(y);
  } finally {
    clearTimeout(timeout);
    pendingYears.delete(y);
    if (y === year) renderCalendar();
  }
}
el('graphRefresh').addEventListener('click', () => requestCalendar(year, true));
fetch('contributions.json')
  .then((r) => {
    if (!r.ok) throw Error('unavailable');
    return r.json();
  })
  .then((data) => {
    calendar = data;
    year = currentYear;
    renderCalendar();
    requestCalendar(year);
  })
  .catch(() => {
    calendar = { years: {} };
    year = currentYear;
    renderCalendar();
    requestCalendar(year);
  });
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          revealObserver.unobserve(e.target);
        }
      }),
    { threshold: 0.06 },
  );
  document.querySelectorAll('.reveal').forEach((x) => {
    x.classList.add('js-reveal');
    revealObserver.observe(x);
  });
}
render();

/* v5 — purposeful motion, linked domains, searchable stack, shareable case studies. */
Object.assign(words, {
  intro: p(
    'Atuo com infraestrutura corporativa, redes e identidade. Desenvolvo projetos de software e aprofundo conhecimentos em segurança, cloud e automação.',
    'I work with enterprise infrastructure, networks and identity. I develop software projects and continue building skills in security, cloud and automation.',
  ),
  relatedProjects: p('Ver projetos relacionados', 'View related projects'),
  previousCase: p('Anterior', 'Previous'),
  nextCase: p('Próximo', 'Next'),
  copyCase: p('Copiar link deste projeto', 'Copy project link'),
});
paths.copy = '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>';
document
  .querySelectorAll(
    '[data-symbol="copy"],#stackFilters [data-symbol],.stack-controls [data-symbol="search"]',
  )
  .forEach((x) => (x.innerHTML = svgIcon(x.dataset.symbol)));
const relatedIds = {
  infra: ['365scores', 'network', 'migration', 'identity', 'home'],
  network: ['365scores', 'network', 'migration', 'home'],
  security: ['identity', 'lab'],
  software: ['finance', 'web', 'home'],
};
const domainNames = {
  infra: words.archInfra,
  network: words.archNetwork,
  security: words.archSecurity,
  software: words.archSoftware,
};
let projectDomain = null;
let visibleProjects = [];
const domainClear = el('clearDomain');
const projectInput = el('projectSearch');
function filterProjects() {
  const query = normalize(projectInput.value.trim());
  return projects.filter(
    (x) =>
      (filter === 'all' || x.category === filter) &&
      (!projectDomain || relatedIds[projectDomain]?.includes(x.id)) &&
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
}
renderProjects = function () {
  const list = filterProjects();
  visibleProjects = list;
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
  el('projectCount').textContent =
    list.length +
    ' ' +
    t(
      list.length === 1
        ? p('projeto encontrado', 'project found')
        : p('projetos encontrados', 'projects found'),
    );
  domainClear.hidden = !projectDomain;
  if (projectDomain) {
    domainClear.textContent = t(domainNames[projectDomain]) + ' ×';
    domainClear.setAttribute(
      'aria-label',
      t(p('Remover filtro: ', 'Clear filter: ')) + t(domainNames[projectDomain]),
    );
  }
  const isFull = filter === 'all' && !projectInput.value.trim() && !projectDomain;
  el('projectGrid').innerHTML = list.length
    ? list
        .map(
          (x) =>
            '<article class="project ' +
            (x.feature && isFull ? 'feature' : '') +
            '" data-project-row="' +
            x.id +
            '"><div class="project-body">' +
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
            t(p('Estudo de caso', 'Case study')) +
            '</button>' +
            (publicationLink(x.id)?.outerHTML || '') +
            '</div><div class="project-visual">' +
            diagram(x) +
            '</div></article>',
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
el('archProjects').addEventListener('click', () => {
  projectDomain = selectedArch;
  filter = 'all';
  projectInput.value = '';
  renderProjects();
});
domainClear.addEventListener('click', () => {
  projectDomain = null;
  renderProjects();
  el('filters')
    .querySelector('[data-filter="' + filter + '"]')
    ?.focus();
});
el('projectGrid').addEventListener('click', (e) => {
  if (e.target.closest('#clearProjects')) {
    projectDomain = null;
    filter = 'all';
    projectInput.value = '';
    renderProjects();
    projectInput.focus();
  }
});
// Keep buttons meaningful rather than firing only an animation.
const baseArchV5 = renderArch;
renderArch = function () {
  baseArchV5();
  el('archProjects').setAttribute(
    'aria-label',
    t(p('Ver projetos relacionados a ', 'View projects related to ')) +
      t(domainNames[selectedArch]),
  );
};

// Technology groups and search: all original cards remain available.
const techFilters = {
  all: p('Todas', 'All'),
  professional: p('Profissional', 'Professional'),
  personal: p('Projetos & prática', 'Projects & practice'),
  learning: p('Laboratório', 'Lab & learning'),
};
const techSearch = el('stackSearch');
let techFilter = 'all';
const infraGroup = stackData.find((x) => x.title.pt === 'Infraestrutura & operações');
if (infraGroup && !infraGroup.skills.includes('Power BI')) infraGroup.skills.push('Power BI');
const netGroup = stackData.find((x) => x.title.pt === 'Redes & hospedagem');
if (netGroup && !netGroup.skills.includes('Netskope')) netGroup.skills.push('Netskope');
// Power BI and Netskope have brand artwork in skillIcons.
renderStack = function () {
  const q = normalize(techSearch.value.trim());
  el('stackFilters').innerHTML = Object.entries(techFilters)
    .map(
      ([k, v]) =>
        '<button class="filter ' +
        (techFilter === k ? 'active' : '') +
        '" data-tech-filter="' +
        k +
        '" aria-pressed="' +
        (techFilter === k) +
        '">' +
        t(v) +
        '</button>',
    )
    .join('');
  const groups = stackData
    .filter((x) => techFilter === 'all' || x.kind === techFilter)
    .map((x) => {
      const titleMatch = normalize(x.title.pt + ' ' + x.title.en).includes(q);
      return { ...x, skills: x.skills.filter((s) => !q || titleMatch || normalize(s).includes(q)) };
    })
    .filter((x) => x.skills.length);
  const unique = new Set(groups.flatMap((x) => x.skills));
  el('stackCount').textContent =
    unique.size +
    ' ' +
    t(
      unique.size === 1
        ? p('tecnologia encontrada', 'technology found')
        : p('tecnologias encontradas', 'technologies found'),
    );
  el('stackGrid').innerHTML = groups.length
    ? groups
        .map(
          (x) =>
            '<article class="stack-card"><div class="stack-heading"><h3>' +
            t(x.title) +
            '</h3><span class="tag ' +
            (x.kind === 'professional' ? 'green' : x.kind === 'personal' ? 'blue' : 'amber') +
            '">' +
            t(x.tag) +
            '</span></div>' +
            skillList(x.skills) +
            '</article>',
        )
        .join('')
    : '<div class="empty-projects"><h3>' +
      t(p('Nenhuma tecnologia encontrada', 'No technologies found')) +
      '</h3><button class="secondary" id="clearStack" type="button">' +
      t(p('Limpar filtros', 'Clear filters')) +
      '</button></div>';
};
techSearch.addEventListener('input', renderStack);
el('stackFilters').addEventListener('click', (e) => {
  const b = e.target.closest('[data-tech-filter]');
  if (b) {
    techFilter = b.dataset.techFilter;
    renderStack();
    el('stackFilters')
      .querySelector('[data-tech-filter="' + techFilter + '"]')
      ?.focus();
  }
});
el('stackGrid').addEventListener('click', (e) => {
  if (e.target.closest('#clearStack')) {
    techSearch.value = '';
    techFilter = 'all';
    renderStack();
    techSearch.focus();
  }
});

// Concrete scope, decisions, and boundaries. No invented quantitative results.
const caseEvidence = {
  '365scores': [
    p(
      'Infraestrutura anterior: apoio à desmontagem e preparação dos componentes para a reestruturação.',
      'Previous infrastructure: assisted with disassembly and preparation of components for restructuring.',
    ),
    p(
      'Infraestrutura física: montagem e organização de rack, cabeamento estruturado Cat6 e equipamentos de alimentação protegida (nobreak).',
      'Physical infrastructure: rack assembly and organization, Cat6 structured cabling and protected power equipment (UPS).',
    ),
    p(
      'Equipamentos envolvidos no projeto: família UniFi Cloud Gateway, switches PoE e access points U6 Pro e AP Lite.',
      'Equipment involved in the project: UniFi Cloud Gateway family, PoE switches, and U6 Pro and AP Lite access points.',
    ),
    p(
      'Conectividade sem fio: participação na instalação e adoção dos access points UniFi.',
      'Wireless connectivity: contributed to installing and adopting UniFi access points.',
    ),
    p(
      'Validação: testes de conectividade e documentação técnica como parte das atividades de implantação.',
      'Validation: connectivity tests and technical documentation as part of deployment activities.',
    ),
  ],
  network: [
    p(
      'Planejamento e implantação com equipamentos UniFi: gateways, switches PoE e access points em ambientes corporativos.',
      'Planning and deployment with UniFi equipment: gateways, PoE switches and access points in enterprise environments.',
    ),
    p(
      'Participação na organização de racks, conectividade cabeada e wireless, incluindo interligações de rede.',
      'Contributed to rack organization, wired and wireless connectivity, including network interconnections.',
    ),
    p(
      'Em outro contexto de sustentação de redes, configuração e restabelecimento de túneis WireGuard para acesso remoto de colaboradores locais e internacionais a compartilhamentos SMB.',
      'In a separate network operations context, configured and restored WireGuard tunnels for remote SMB share access by local and international employees.',
    ),
    p(
      'Os diagramas mostram a função dos componentes, não os endereços, configurações ou topologias reais de clientes.',
      'The diagrams show component roles rather than real customer addresses, configurations or topologies.',
    ),
  ],
  migration: [
    p(
      'Desmontagem e organização de estações de trabalho, equipamentos de rack e servidor para a mudança física.',
      'Disassembly and organization of workstations, rack equipment and server for physical relocation.',
    ),
    p(
      'Planejamento das dependências de conectividade e reconfiguração de acesso, incluindo mudanças relacionadas ao IP público.',
      'Planning connectivity dependencies and access reconfiguration, including changes involving the public IP.',
    ),
    p(
      'A continuidade da operação orientou o planejamento; não são apresentados indicadores internos ou configurações sensíveis.',
      'Operational continuity guided planning; internal metrics and sensitive configurations are not disclosed.',
    ),
  ],
  identity: [
    p(
      'Administração de contas, grupos e permissões no Active Directory e no Microsoft Entra ID dentro do escopo autorizado.',
      'Administration of accounts, groups and permissions in Active Directory and Microsoft Entra ID within the authorized scope.',
    ),
    p(
      'Suporte a serviços Microsoft 365, processos de onboarding e offboarding e ações relacionadas à autenticação multifator.',
      'Support for Microsoft 365 services, onboarding and offboarding processes and multifactor authentication actions.',
    ),
    p(
      'Separação entre identidade, colaboração e acesso a recursos é o foco do diagrama.',
      'The diagram focuses on the separation between identity, collaboration and access to resources.',
    ),
  ],
  finance: [
    p(
      'Implementado em memória: backend Java 21 / Spring Boot, lançamentos e cálculo de saldo.',
      'Implemented in memory: Java 21 / Spring Boot backend, transactions and balance calculation.',
    ),
    p(
      'Endpoints iniciais: /api/v1/transactions e /api/v1/balance.',
      'Initial endpoints: /api/v1/transactions and /api/v1/balance.',
    ),
    p(
      'Arquitetura-alvo: frontend Angular + TypeScript, persistência PostgreSQL e monólito modular.',
      'Target architecture: Angular + TypeScript frontend, PostgreSQL persistence and a modular monolith.',
    ),
    p(
      'Persistência, autenticação e publicação ainda fazem parte da evolução planejada.',
      'Persistence, authentication and deployment remain part of the planned evolution.',
    ),
  ],
  web: [
    p(
      'Desenvolvimento de páginas responsivas com HTML, CSS e JavaScript; React também esteve entre as tecnologias utilizadas em projetos.',
      'Responsive page development with HTML, CSS and JavaScript; React was also used in projects.',
    ),
    p(
      'Versionamento com Git e GitHub e publicação com plataformas de hospedagem web, como Netlify, Vercel e Cloudflare.',
      'Version control with Git and GitHub and deployment with web hosting platforms such as Netlify, Vercel and Cloudflare.',
    ),
  ],
  lab: [
    p(
      'Máquinas virtuais Kali Linux e alvo de treinamento em VirtualBox para exercícios autorizados e isolados.',
      'Kali Linux virtual machines and a training target in VirtualBox for authorized, isolated exercises.',
    ),
    p(
      'Objetivo: compreender fundamentos de segurança, análise e monitoramento. Não representa atuação profissional em pentest ou SOC.',
      'Goal: understand security, analysis and monitoring fundamentals. Does not imply professional penetration testing or SOC work.',
    ),
  ],
  home: [
    p(
      'Debian e Docker/Compose como base para estudos de serviços autogerenciados.',
      'Debian and Docker/Compose as the basis for self-hosted service studies.',
    ),
    p(
      'Ferramentas exploradas no laboratório: Portainer, Pi-hole, Uptime Kuma, Zabbix e Grafana.',
      'Tools explored in the lab: Portainer, Pi-hole, Uptime Kuma, Zabbix and Grafana.',
    ),
    p(
      'O laboratório está em pausa; o diagrama é conceitual e não indica serviços disponíveis em tempo real.',
      'The lab is paused; the diagram is conceptual and does not indicate live service availability.',
    ),
  ],
};
// Public LinkedIn evidence, shared by the case card and detail view.
const casePublicationLinks = {
  '365scores':
    'https://www.linkedin.com/posts/leonardolssantos_infraestruturati-redesdecomputadores-ubiquiti-activity-7527446434657492992-DfV5',
  migration:
    'https://www.linkedin.com/posts/leonardolssantos_infraestruturati-itinfrastructure-networking-activity-7538403781433171968-_2b1',
};
const publicationLabel = () =>
  t(p('Ver publicação e fotos no LinkedIn ↗', 'View post and photos on LinkedIn ↗'));
function publicationLink(id) {
  const href = casePublicationLinks[id];
  if (!href) return null;
  const a = document.createElement('a');
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.className = 'secondary';
  a.textContent = publicationLabel();
  a.setAttribute(
    'aria-label',
    publicationLabel() + ' — ' + t(p('abre em nova aba', 'opens in a new tab')),
  );
  return a;
}
const v5BaseDetail = renderDetail;
const caseDialog = el('detail');
const copyStatus = el('caseCopyStatus');
let caseOrder = [];
renderDetail = function () {
  v5BaseDetail();
  const item = projects.find((x) => x.id === activeProject);
  if (!item) return;
  const publication = publicationLink(item.id);
  if (publication) {
    const note = el('detailContent').querySelector('.note');
    const row = document.createElement('p');
    row.className = 'case-publication';
    row.append(publication);
    el('detailContent').insertBefore(row, note || null);
  }

  const evidence = caseEvidence[item.id] || [];
  if (evidence.length) {
    const box = document.createElement('section');
    box.className = 'case-evidence';
    const h = document.createElement('h3');
    h.textContent = t(p('Escopo técnico e decisões', 'Technical scope and decisions'));
    box.append(h);
    const ul = document.createElement('ul');
    evidence.forEach((v) => {
      const li = document.createElement('li');
      li.textContent = t(v);
      ul.append(li);
    });
    box.append(ul);
    const note = el('detailContent').querySelector('.note');
    el('detailContent').insertBefore(box, note || null);
  }
  caseOrder = (
    visibleProjects.some((x) => x.id === activeProject) ? visibleProjects : projects
  ).map((x) => x.id);
  const i = caseOrder.indexOf(activeProject);
  el('casePrev').disabled = i <= 0;
  el('caseNext').disabled = i < 0 || i >= caseOrder.length - 1;
  el('casePosition').textContent =
    t(p('Projeto', 'Project')) + ' ' + (i + 1) + ' / ' + caseOrder.length;
  copyStatus.textContent = '';
};
function changeCase(delta) {
  const next = caseOrder[caseOrder.indexOf(activeProject) + delta];
  if (!next) return;
  activeProject = next;
  renderDetail();
  caseDialog.scrollTop = 0;
  el('close').focus();
}
el('casePrev').addEventListener('click', () => changeCase(-1));
el('caseNext').addEventListener('click', () => changeCase(1));
el('caseCopy').addEventListener('click', async () => {
  if (!activeProject) return;
  const link = new URL(document.querySelector('link[rel="canonical"]').href);
  link.searchParams.set('project', activeProject);
  link.hash = 'projects';
  try {
    if (!navigator.clipboard) throw Error('unavailable');
    await navigator.clipboard.writeText(link.href);
    copyStatus.textContent = t(p('Link copiado.', 'Link copied.'));
  } catch {
    copyStatus.textContent = t(p('Link do projeto: ', 'Project link: ')) + link.href;
  }
});
const baseV5Render = render;
render = function () {
  baseV5Render();
  const placeholder = t(p('Buscar tecnologia', 'Search technology'));
  techSearch.placeholder = placeholder;
  techSearch.setAttribute('aria-label', placeholder);
  el('stackFilters').setAttribute('aria-label', t(p('Filtrar tecnologias', 'Filter technologies')));
  document.title = t(
    p('Leonardo Santos | Portfólio de Tecnologia', 'Leonardo Santos | Technology Portfolio'),
  );
};
render();
const incoming = new URLSearchParams(location.search).get('project');
if (projects.some((x) => x.id === incoming)) {
  activeProject = incoming;
  renderDetail();
  caseDialog.showModal();
  el('close').focus();
}

// Scroll progress gives a quiet sense of position in this long portfolio.
const progressBar = el('readingProgress');
let progressBusy = false;
function showReadingProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  const x = max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0;
  progressBar.style.transform = 'scaleX(' + x + ')';
  progressBusy = false;
}
window.addEventListener(
  'scroll',
  () => {
    if (!progressBusy) {
      progressBusy = true;
      requestAnimationFrame(showReadingProgress);
    }
  },
  { passive: true },
);
window.addEventListener('resize', showReadingProgress);
showReadingProgress();

globalThis.PUBLIC_PROJECT_CATALOG = {"projects":[{"id":"365scores","lifecycle":"completed"}],"version":1};
const p = (pt, en) => ({ pt, en });
let lang = 'pt',
  filter = 'all',
  activeProject = null,
  repoData = null,
  repoState = 'loading';
try {
  lang = localStorage.getItem('portfolio-lang') === 'en' ? 'en' : 'pt';
} catch {}
const t = (o) => (typeof o === 'string' ? o : o[lang]);
const words = {
  home: p('Início', 'Home'),
  projects: p('Projetos', 'Projects'),
  experience: p('Experiência', 'Experience'),
  stack: p('Tecnologias', 'Technology'),
  contact: p('Contato', 'Contact'),
  location: p(
    'Rio de Janeiro, Brasil · Tecnologia & Operações',
    'Rio de Janeiro, Brazil · Technology & Operations',
  ),
  role: p(
    'Infraestrutura, segurança<br>e engenharia de software.',
    'Infrastructure, security<br>and software engineering.',
  ),
  intro: p(
    'Conecto sistemas, redes e pessoas para transformar desafios técnicos em soluções sustentáveis. Da infraestrutura corporativa ao desenvolvimento de aplicações.',
    'I connect systems, networks and people to turn technical challenges into sustainable solutions. From enterprise infrastructure to application development.',
  ),
  explore: p('Explorar projetos', 'Explore projects'),
  concept: p('Conceitual', 'Conceptual'),
  portfolio: p('PORTFÓLIO', 'PORTFOLIO'),
  selected: p(
    'Projetos selecionados<span class="accent">.</span>',
    'Selected projects<span class="accent">.</span>',
  ),
  projectIntro: p(
    'Experiência aplicada e experimentos pessoais, com contexto e arquitetura.',
    'Applied experience and personal experiments, with context and architecture.',
  ),
  journey: p('TRAJETÓRIA', 'JOURNEY'),
  career: p(
    'Experiência profissional<span class="accent">.</span>',
    'Professional experience<span class="accent">.</span>',
  ),
  careerIntro: p(
    'Da resolução de incidentes ao planejamento e sustentação de ambientes corporativos.',
    'From incident resolution to planning and sustaining enterprise environments.',
  ),
  education: p('FORMAÇÃO ACADÊMICA', 'EDUCATION'),
  educationTitle: p('Aprendizado contínuo', 'Continuous learning'),
  degree: p('Análise e Desenvolvimento de Sistemas', 'Systems Analysis and Development'),
  completed: p('Concluído', 'Completed'),
  mba: p(
    'MBA em Segurança da Informação e Cibersegurança',
    'MBA in Information Security and Cybersecurity',
  ),
  studying: p('Em andamento', 'In progress'),
  cisco: p('Introdução à Cibersegurança', 'Introduction to Cybersecurity'),
  toolbox: p('FERRAMENTAS', 'TOOLBOX'),
  tech: p(
    'Stack tecnológica<span class="accent">.</span>',
    'Technology stack<span class="accent">.</span>',
  ),
  stackIntro: p(
    'Separação entre tecnologias utilizadas profissionalmente e conhecimentos em evolução.',
    'A distinction between professionally applied technologies and developing skills.',
  ),
  githubTitle: p(
    'Código & aprendizado<span class="accent">.</span>',
    'Code & learning<span class="accent">.</span>',
  ),
  repoLink: p('Ver repositórios', 'View repositories'),
  githubDesc: p(
    'Projetos públicos, experimentos e evolução técnica.',
    'Public projects, experiments and technical growth.',
  ),
  contactEyebrow: p('VAMOS CONVERSAR', 'LET’S CONNECT'),
  contactTitle: p(
    'Vamos construir<br>algo relevante<span class="accent">.</span>',
    'Let’s build<br>something meaningful<span class="accent">.</span>',
  ),
  contactDesc: p(
    'Interesse em oportunidades e colaboração nas áreas de infraestrutura, segurança, cloud e desenvolvimento.',
    'Interested in opportunities and collaboration across infrastructure, security, cloud and development.',
  ),
  linkedinContact: p('Conectar no LinkedIn', 'Connect on LinkedIn'),
  privacy: p(
    'Projetos corporativos autorizados ou anonimizados · Diagramas conceituais',
    'Authorized or anonymized corporate projects · Conceptual diagrams',
  ),
  top: p('Voltar ao topo', 'Back to top'),
  caseStudy: p('ESTUDO DE CASO', 'CASE STUDY'),
};
const categories = {
  all: p('Todos', 'All'),
  professional: p('Profissional', 'Professional'),
  personal: p('Pessoal', 'Personal'),
  learning: p('Estudos & desenvolvimento', 'Learning & development'),
};
const statuses = {
  professional: p('EXPERIÊNCIA PROFISSIONAL', 'PROFESSIONAL EXPERIENCE'),
  personal: p('PROJETO PESSOAL', 'PERSONAL PROJECT'),
  learning: p('EM DESENVOLVIMENTO', 'IN DEVELOPMENT'),
  lab: p('LABORATÓRIO DE ESTUDOS', 'LEARNING LAB'),
};
const projects = [
  {
    id: '365scores',
    status: 'professional',
    category: 'professional',
    feature: true,
    title: p(
      '365Scores — Reestruturação de rede corporativa',
      '365Scores — Enterprise network restructuring',
    ),
    description: p(
      'São Paulo/SP · 2026. Participação na reestruturação da infraestrutura de rede, montagem de rack e implantação de conectividade com Ubiquiti UniFi.',
      'São Paulo, Brazil · 2026. Contributed to network infrastructure restructuring, rack assembly and Ubiquiti UniFi connectivity deployment.',
    ),
    nodes: [
      ['◉', 'Gateway'],
      ['▤', 'Switch PoE'],
      ['⌁', p('Access points', 'Access points')],
      ['▣', p('Dispositivos', 'Devices')],
    ],
    skills: ['Ubiquiti UniFi', 'Switching', 'Wi-Fi'],
    context: p(
      'Projeto profissional realizado em São Paulo, em 2026. O escopo envolveu a renovação da infraestrutura física e de conectividade corporativa da 365Scores, com rede cabeada e sem fio.',
      'Professional project carried out in São Paulo, Brazil, in 2026. The scope involved restructuring 365Scores’ physical and corporate connectivity infrastructure, including wired and wireless networking.',
    ),
    work: p(
      'Apoiei a desmontagem da infraestrutura anterior, a montagem e organização do rack, a instalação e adoção de access points UniFi, a organização do cabeamento, os testes de conectividade e a documentação técnica. Minha atuação foi parte da equipe de implantação.',
      'I supported the removal of the previous infrastructure, rack assembly and organization, installation and adoption of UniFi access points, cable management, connectivity testing and technical documentation. I contributed as part of the deployment team.',
    ),
    result: p(
      'A experiência fortaleceu meu conhecimento em infraestrutura física, redes corporativas, integração de equipamentos UniFi e validação de conectividade durante uma implantação. Não apresento métricas de desempenho ou disponibilidade sem evidência autorizada.',
      'The experience strengthened my knowledge of physical infrastructure, enterprise networking, UniFi device integration and connectivity validation during deployment. No performance or availability metrics are claimed without authorized evidence.',
    ),
    note: p(
      'Divulgação do nome da empresa autorizada. O diagrama é funcional e ilustrativo, não representa a topologia real da 365Scores. Por confidencialidade, não são exibidos dados de colaboradores, endereços, inventário detalhado, configurações internas ou fotografias do ambiente.',
      'Company name disclosure authorized. This functional diagram is illustrative, not 365Scores’ actual topology. To preserve confidentiality, employee data, addresses, detailed inventory, internal configurations and workplace photographs are not shown.',
    ),
  },
  {
    id: 'network',
    status: 'professional',
    category: 'professional',
    feature: true,
    theme: '',
    title: p('Implantação de redes corporativas', 'Enterprise network deployment'),
    description: p(
      'Planejamento e implantação de conectividade em ambientes corporativos, com equipamentos UniFi e infraestrutura de rede estruturada.',
      'Planning and deploying connectivity in corporate environments using UniFi equipment and structured network infrastructure.',
    ),
    nodes: [
      ['◉', 'Gateway'],
      ['▤', 'Switch'],
      ['⌁', 'Access point'],
      ['▣', p('Dispositivos', 'Devices')],
    ],
    skills: ['Ubiquiti UniFi', 'Switching', 'Wi-Fi', 'Fiber', 'WireGuard'],
    context: p(
      'Projetos de conectividade com necessidades distintas de cobertura wireless, distribuição de rede e infraestrutura física.',
      'Connectivity projects with different wireless coverage, network distribution and physical infrastructure requirements.',
    ),
    work: p(
      'Participação no planejamento, seleção e instalação de equipamentos, organização dos racks, conexão dos equipamentos de rede e validação da conectividade.',
      'Contributed to planning, equipment selection and installation, rack organization, network device connections and connectivity validation.',
    ),
    result: p(
      'Experiência prática em implantação e integração de componentes de rede. O diagrama resume uma topologia genérica, não uma rede de cliente.',
      'Hands-on experience deploying and integrating network components. The diagram summarizes a generic topology, not a client network.',
    ),
  },
  {
    id: 'migration',
    status: 'professional',
    category: 'professional',
    theme: 'alt',
    title: p(
      'Franchetti Spa — Migração de infraestrutura',
      'Franchetti Spa — Infrastructure relocation',
    ),
    description: p(
      'Participação, pela MCRS Tecnologias, na migração da infraestrutura de TI da Franchetti Spa entre escritórios, com foco na continuidade operacional e reconfiguração de serviços.',
      'Contributed through MCRS Tecnologias to Franchetti Spa’s IT infrastructure relocation between offices, focusing on operational continuity and service reconfiguration.',
    ),
    nodes: [
      ['▣', p('Origem', 'Source')],
      ['⇄', p('Migração', 'Relocation')],
      ['▤', p('Destino', 'Target')],
    ],
    skills: ['Windows Server', 'Networking', 'IT Operations'],
    context: p(
      'Mudança de escritório da Franchetti Spa e transferência dos recursos tecnológicos utilizados pelos colaboradores.',
      'Relocation of Franchetti Spa’s office and the technology resources used by its employees.',
    ),
    work: p(
      'Desmontagem e organização de estações, equipamentos de rack e servidor, apoio à reconfiguração da conectividade e planejamento da transição.',
      'Disassembly and organization of workstations, rack equipment and server, support for connectivity reconfiguration and transition planning.',
    ),
    result: p(
      'Aprendizado sobre dependências, comunicação, preparação e validação de infraestrutura durante uma mudança. Não são divulgados endereços, configurações ou indicadores internos.',
      'Learnings about dependencies, communication, preparation and infrastructure validation during relocation. No internal addresses, configurations or metrics are disclosed.',
    ),
  },
  {
    id: 'identity',
    status: 'professional',
    category: 'professional',
    theme: 'green-bg',
    title: p('Identidade e acesso corporativo', 'Enterprise identity & access'),
    description: p(
      'Administração de usuários e grupos, suporte ao Microsoft 365 e ações de acesso dentro das permissões atribuídas.',
      'User and group administration, Microsoft 365 support and access actions within assigned permissions.',
    ),
    nodes: [
      ['♙', p('Usuário', 'User')],
      ['◈', 'AD / Entra ID'],
      ['▣', 'Microsoft 365'],
    ],
    skills: ['Active Directory', 'Entra ID', 'MFA', 'Microsoft 365'],
    context: p(
      'Sustentação de um ambiente corporativo com identidade, colaboração e recursos compartilhados.',
      'Operational support for a corporate environment with identity, collaboration and shared resources.',
    ),
    work: p(
      'Gestão de contas e grupos, auxílio a onboarding/offboarding, manutenção de acessos e ações de MFA e sessões no escopo autorizado.',
      'Account and group management, onboarding/offboarding support, access maintenance, and MFA and session actions within the authorized scope.',
    ),
    result: p(
      'Experiência com processos de acesso e sustentação de identidades, sem apresentar políticas ou dados de usuários reais.',
      'Experience with access processes and identity operations, without disclosing policies or real user data.',
    ),
  },
  {
    id: 'finance',
    status: 'learning',
    category: 'learning',
    feature: true,
    theme: 'purple',
    title: 'Finance AI',
    description: p(
      'Aplicação de finanças pessoais em construção, com arquitetura de monólito modular e foco em engenharia backend.',
      'Personal finance application under development, using a modular monolith architecture with a backend engineering focus.',
    ),
    nodes: [
      ['▣', 'Angular'],
      ['&lt;/&gt;', 'Spring Boot'],
      ['▤', 'PostgreSQL'],
    ],
    skills: ['Java 21', 'Spring Boot', 'Angular', 'PostgreSQL'],
    context: p(
      'Projeto pessoal para aprender desenvolvimento e organizar finanças por meio de lançamentos e consultas de saldo.',
      'A personal project for learning software development and organizing finances via transactions and balance queries.',
    ),
    work: p(
      'Bootstrap do backend Java 21 com Spring Boot e endpoints iniciais de transações e saldo em memória. Angular e PostgreSQL fazem parte da arquitetura planejada.',
      'Java 21/Spring Boot backend bootstrap and initial in-memory transaction and balance endpoints. Angular and PostgreSQL are part of the planned architecture.',
    ),
    result: p(
      'Protótipo inicial local. Persistência, autenticação e publicação ainda não concluídas; diagrama representa a arquitetura-alvo.',
      'Initial local prototype. Persistence, authentication and deployment are not yet complete; diagram represents the target architecture.',
    ),
    note: p(
      'Arquitetura planejada; não representa um sistema em produção.',
      'Planned architecture; not a production system.',
    ),
  },
  {
    id: 'web',
    status: 'personal',
    category: 'personal',
    theme: 'alt',
    title: p('Desenvolvimento web', 'Web development'),
    description: p(
      'Projetos de landing pages responsivas e publicação de aplicações web, com versionamento e serviços de hospedagem.',
      'Responsive landing page projects and web application deployment using version control and hosting services.',
    ),
    nodes: [
      ['&lt;/&gt;', 'Web'],
      ['◇', 'GitHub'],
      ['☁', 'Hosting'],
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'Git', 'Cloudflare'],
    context: p(
      'Criação de presença digital para projetos e clientes, com atenção à experiência em dispositivos móveis.',
      'Creating a digital presence for projects and clients, with attention to mobile experience.',
    ),
    work: p(
      'Desenvolvimento de páginas, organização do código em Git e participação em publicação e configuração de hospedagem.',
      'Page development, Git-based code organization, and participation in deployment and hosting configuration.',
    ),
    result: p(
      'Experiência de ponta a ponta em projetos web; nomes e materiais de clientes foram omitidos.',
      'End-to-end exposure to web projects; client names and materials have been omitted.',
    ),
  },
  {
    id: 'lab',
    status: 'lab',
    category: 'learning',
    theme: 'green-bg',
    title: p('Laboratório de cibersegurança', 'Cybersecurity lab'),
    description: p(
      'Ambiente virtual isolado para estudar fundamentos de segurança, análise e monitoramento de sistemas.',
      'Isolated virtual environment to study security fundamentals, analysis and system monitoring.',
    ),
    nodes: [
      ['◈', 'Kali Linux'],
      ['⌘', 'VirtualBox'],
      ['▣', p('VM de treino', 'Training VM')],
    ],
    skills: ['Kali Linux', 'VirtualBox', 'Security Fundamentals'],
    context: p(
      'Aprendizado pessoal em ambiente controlado e autorizado, separado de redes corporativas e sistemas externos.',
      'Personal learning in a controlled, authorized environment, separate from corporate networks and external systems.',
    ),
    work: p(
      'Uso de máquinas virtuais para estudar conceitos de segurança e planejamento de exercícios de monitoramento.',
      'Using virtual machines to study security concepts and plan monitoring exercises.',
    ),
    result: p(
      'Laboratório de aprendizado, não experiência profissional em pentest ou SOC.',
      'Learning lab, not professional penetration testing or SOC experience.',
    ),
  },
  {
    id: 'home',
    status: 'lab',
    category: 'learning',
    title: p('Home lab de infraestrutura', 'Infrastructure home lab'),
    description: p(
      'Estudos de serviços autogerenciados em Linux, containers e observabilidade em um ambiente doméstico.',
      'Studying self-hosted Linux services, containers and observability in a home environment.',
    ),
    nodes: [
      ['▤', 'Debian'],
      ['◫', 'Docker'],
      ['⌁', 'Monitoring'],
    ],
    skills: ['Debian', 'Docker', 'Portainer', 'Grafana', 'Zabbix'],
    context: p(
      'Ambiente pessoal para experimentar administração Linux e serviços self-hosted.',
      'Personal environment to experiment with Linux administration and self-hosted services.',
    ),
    work: p(
      'Planejamento e experimentação de serviços em containers e ferramentas de monitoramento; projeto atualmente em pausa.',
      'Planning and experimenting with containerized services and monitoring tools; currently paused.',
    ),
    result: p(
      'Aprendizado em administração e observabilidade. Os componentes são uma representação dos estudos, não um serviço ativo garantido.',
      'Learning about administration and observability. Components represent areas of study, not guaranteed active services.',
    ),
  },
];
// Approved catalog entries are embedded by the build.
const catalogText = (value) => {
  const escape = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  return typeof value === 'string' ? escape(value) : p(escape(value.pt), escape(value.en));
};
for (const entry of globalThis.PUBLIC_PROJECT_CATALOG?.projects || []) {
  const existing = projects.find((x) => x.id === entry.id);
  if (existing) {
    existing.lifecycle = entry.lifecycle;
    continue;
  }
  if (!entry.title) continue;
  const item = {
    id: entry.id,
    lifecycle: entry.lifecycle,
    category: entry.category,
    status: entry.status,
    skills: entry.skills,
    nodes: entry.nodes.map((n) => ['◉', catalogText(n)]),
  };
  for (const key of ['title', 'description', 'context', 'work', 'result'])
    item[key] = catalogText(entry[key]);
  projects.push(item);
}
const timeline = [
  {
    company: 'Positivo S+',
    role: {
      pt: 'Analista de Service Desk',
      en: 'Service Desk Analyst',
    },
    date: {
      pt: 'DEZ 2026 – ATUAL',
      en: 'DEC 2026 – PRESENT',
    },
    current: true,
    description: {
      pt: 'Operações de TI no ONS, com foco no atendimento corporativo e na continuidade dos serviços.',
      en: 'IT operations at ONS, focused on enterprise support and service continuity.',
    },
    duties: [
      {
        pt: 'Classificação, priorização e acompanhamento de incidentes e requisições no ServiceNow.',
        en: 'Classify, prioritize and track incidents and requests in ServiceNow.',
      },
      {
        pt: 'Diagnóstico de falhas em sistemas operacionais, aplicações corporativas e conectividade.',
        en: 'Troubleshoot operating systems, enterprise applications and connectivity.',
      },
      {
        pt: 'Suporte remoto com TeamViewer e atendimento ao Microsoft 365 e Active Directory.',
        en: 'Provide remote support with TeamViewer and support Microsoft 365 and Active Directory.',
      },
      {
        pt: 'Acompanhamento de SLA e escalonamento para equipes especializadas.',
        en: 'Track SLAs and escalate issues to specialist teams.',
      },
      {
        pt: 'Apoio ao controle de ativos e à manutenção da base de conhecimento.',
        en: 'Support asset management and maintain the knowledge base.',
      },
    ],
    skills: ['ServiceNow', 'ITSM', 'Microsoft 365', 'Active Directory', 'TeamViewer', 'Windows'],
  },
  {
    company: 'MCRS Tecnologias',
    role: {
      pt: 'Analista de Infraestrutura de TI',
      en: 'IT Infrastructure Analyst',
    },
    date: {
      pt: 'OUT 2025 – DEZ 2026',
      en: 'OCT 2025 – DEC 2026',
    },
    description: {
      pt: 'Sustentação da infraestrutura corporativa da Franchetti Spa e participação em projetos de redes e migração.',
      en: 'Supported Franchetti Spa’s corporate infrastructure and contributed to network and relocation projects.',
    },
    duties: [
      {
        pt: 'Suporte N1/N2 presencial e remoto para estações Windows, aplicações, impressoras e rede.',
        en: 'Provide on-site and remote L1/L2 support for Windows workstations, applications, printers and networking.',
      },
      {
        pt: 'Administração de usuários e grupos no Active Directory, manutenção de acessos e permissões NTFS.',
        en: 'Administer Active Directory users and groups and maintain access and NTFS permissions.',
      },
      {
        pt: 'Gestão de contas e licenças Microsoft 365 e ações autorizadas no Entra ID, incluindo MFA e revogação de sessões.',
        en: 'Manage Microsoft 365 accounts and licenses and perform authorized Entra ID actions, including MFA and session revocation.',
      },
      {
        pt: 'Configuração e restabelecimento de VPN WireGuard para acesso ao servidor SMB por colaboradores locais e internacionais.',
        en: 'Configure and restore WireGuard VPN access to the SMB file server for local and international employees.',
      },
      {
        pt: 'Apoio a onboarding e offboarding, preparação de equipamentos e adequação de acessos.',
        en: 'Support onboarding and offboarding, equipment preparation and access changes.',
      },
      {
        pt: 'Participação na migração física de infraestrutura e na validação da conectividade no novo escritório.',
        en: 'Contribute to physical infrastructure relocation and connectivity validation at the new office.',
      },
      {
        pt: 'Suporte a Teams, Outlook, OneDrive e SharePoint, atualização de inventário e documentação técnica.',
        en: 'Support Teams, Outlook, OneDrive and SharePoint, and update inventory and technical documentation.',
      },
    ],
    skills: [
      'Windows Server',
      'Active Directory',
      'Entra ID',
      'Microsoft 365',
      'WireGuard',
      'SMB',
      'UniFi',
    ],
  },
  {
    company: 'MCRS Tecnologias',
    role: {
      pt: 'Técnico de TI',
      en: 'IT Technician',
    },
    date: {
      pt: 'MAI 2025 – OUT 2025',
      en: 'MAY 2025 – OCT 2025',
    },
    description: {
      pt: 'Suporte presencial e remoto a clientes corporativos, com manutenção de estações e diagnóstico de conectividade.',
      en: 'On-site and remote enterprise support, including workstation maintenance and connectivity troubleshooting.',
    },
    duties: [
      {
        pt: 'Diagnóstico e resolução de falhas em Windows, softwares, impressoras e periféricos.',
        en: 'Diagnose and resolve issues with Windows, software, printers and peripherals.',
      },
      {
        pt: 'Instalação e configuração de sistemas e aplicações, manutenção preventiva e corretiva.',
        en: 'Install and configure systems and applications and perform preventive and corrective maintenance.',
      },
      {
        pt: 'Atendimento a falhas de conectividade e acesso a recursos de rede.',
        en: 'Troubleshoot connectivity and network resource access.',
      },
      {
        pt: 'Orientação aos usuários, registro de atendimentos e organização de equipamentos e documentação.',
        en: 'Guide users, record support activities and organize equipment and documentation.',
      },
    ],
    skills: ['Windows', 'Networking', 'IT Support'],
  },
  {
    company: 'Atuação independente',
    role: {
      pt: 'Técnico de TI · Serviços particulares',
      en: 'IT Technician · Freelance services',
    },
    date: {
      pt: 'JAN 2019 – ATUAL',
      en: 'JAN 2019 – PRESENT',
    },
    description: {
      pt: 'Suporte técnico a clientes particulares, com diagnóstico e manutenção de computadores e redes Wi-Fi.',
      en: 'Independent technical support, including computer and Wi-Fi troubleshooting and maintenance.',
    },
    duties: [
      {
        pt: 'Manutenção preventiva e corretiva, diagnóstico de falhas e substituição de componentes.',
        en: 'Perform preventive and corrective maintenance, diagnose faults and replace components.',
      },
      {
        pt: 'Instalação de Windows, drivers, aplicações e periféricos, além de avaliação de upgrades.',
        en: 'Install Windows, drivers, applications and peripherals and assess upgrades.',
      },
      {
        pt: 'Configuração de Wi-Fi, diagnóstico de conexão e orientação sobre atualizações e segurança.',
        en: 'Configure Wi-Fi, troubleshoot connections and advise on updates and security.',
      },
    ],
    skills: ['Windows', 'Wi-Fi', 'Hardware'],
  },
];
const stackData = [
  {
    tag: p('USO PROFISSIONAL', 'PROFESSIONAL USE'),
    title: p('Infraestrutura & operações', 'Infrastructure & operations'),
    skills: [
      'Windows Server',
      'Active Directory',
      'GPO',
      'DNS',
      'Microsoft 365',
      'ServiceNow',
      'ITSM',
      'TeamViewer',
      'Linux',
    ],
  },
  {
    tag: p('USO PROFISSIONAL', 'PROFESSIONAL USE'),
    title: p('Redes & identidade', 'Networks & identity'),
    skills: ['UniFi', 'Switching', 'Wi-Fi', 'VPN', 'Entra ID', 'IAM', 'MFA', 'NTFS'],
  },
  {
    tag: p('PROJETOS PESSOAIS E ESTUDOS', 'PERSONAL PROJECTS & LEARNING'),
    title: p('Desenvolvimento & cloud', 'Development & cloud'),
    skills: [
      'Java',
      'Spring Boot',
      'Angular',
      'TypeScript',
      'PostgreSQL',
      'Git',
      'GitHub',
      'Docker',
    ],
  },
  {
    tag: p('EM APRENDIZADO', 'IN LEARNING'),
    title: p('Segurança & automação', 'Security & automation'),
    skills: ['Kali Linux', 'VirtualBox', 'Terraform', 'Grafana', 'Zabbix', 'PowerShell', 'Python'],
  },
];
const el = (id) => document.getElementById(id);
const escapeHtml = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (x) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[x],
  );
const baseLabel = (item) =>
  '<span class="tag ' +
  (item.status === 'professional' ? 'green' : item.status === 'personal' ? 'blue' : 'amber') +
  '">' +
  t(statuses[item.status]) +
  '</span>';
const lifecycleLabels = {
  planned: p('Planejado', 'Planned'),
  'in-progress': p('Em andamento', 'In progress'),
  completed: p('Concluído', 'Completed'),
  paused: p('Pausado', 'Paused'),
};
const label = (item) =>
  baseLabel(item) +
  (lifecycleLabels[item.lifecycle]
    ? ' <span class="tag">' + t(lifecycleLabels[item.lifecycle]) + '</span>'
    : '');
function diagram(item) {
  return (
    '<div class="diagram ' +
    (item.theme || '') +
    '" role="img" aria-label="' +
    escapeHtml(t(p('Diagrama conceitual', 'Conceptual diagram'))) +
    ': ' +
    escapeHtml(item.nodes.map((n) => t(n[1])).join(' → ')) +
    '"><span class="diagram-label">' +
    t(p('ARQUITETURA CONCEITUAL', 'CONCEPTUAL ARCHITECTURE')) +
    '</span>' +
    item.nodes
      .map(
        (n) =>
          '<div class="flow-node"><strong>' + n[0] + '</strong><span>' + t(n[1]) + '</span></div>',
      )
      .join('<span class="wire"></span>') +
    '</div>'
  );
}
const skillList = (skills) =>
  '<div class="skills">' +
  skills
    .map(
      (s) =>
        '<span class="skill">' +
        (window.skillIconHTML ? window.skillIconHTML(s) : '') +
        '<span>' +
        escapeHtml(s) +
        '</span></span>',
    )
    .join('') +
  '</div>';
function renderProjects() {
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
  el('projectGrid').innerHTML = projects
    .filter((x) => filter === 'all' || x.category === filter)
    .map(
      (x) =>
        '<article class="project ' +
        (x.feature && filter === 'all' ? 'feature' : '') +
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
        '<button class="details" data-project="' +
        x.id +
        '">' +
        t(p('Ver estudo de caso', 'View case study')) +
        '</button></div></article>',
    )
    .join('');
}
function renderTimeline() {
  el('timeline').innerHTML = timeline
    .map(
      (x, i) =>
        '<article class="timeline-entry ' +
        (x.current ? 'current' : '') +
        '"><div class="date">' +
        escapeHtml(t(x.date)) +
        '</div><h3>' +
        escapeHtml(t(x.role)) +
        '</h3>' +
        (x.company === 'MCRS Tecnologias' && x.description.pt.includes('Franchetti')
          ? '<div class="company company-client"><span class="company-mark franchetti"><img src="companies/franchetti.svg" alt="" width="142" height="16"></span><span><strong>Franchetti Spa</strong><small>' +
            t(
              p(
                'Cliente · Prestação de serviços via MCRS Tecnologias',
                'Client · Services through MCRS Tecnologias',
              ),
            ) +
            '</small></span></div>'
          : x.company === 'Positivo S+'
            ? '<div class="company company-positive"><span class="company-mark positivo"><img src="companies/positivo.svg" alt="" width="90" height="18"></span><span><strong>Positivo S+</strong><small>' +
              t(p('Empregadora', 'Employer')) +
              '</small></span><span class="company-mark ons"><img src="companies/ons.svg" alt="" width="100" height="23"></span><span><strong>ONS</strong><small>' +
              t(p('Cliente · Alocação profissional', 'Client · Assigned to client')) +
              '</small></span></div>'
            : '<div class="company"><span>' + escapeHtml(x.company) + '</span></div>') +
        '<p>' +
        escapeHtml(t(x.description)) +
        '</p><details class="experience-details" ' +
        (i < 2 ? 'open' : '') +
        '><summary>' +
        t(p('Responsabilidades e tecnologias', 'Responsibilities and technologies')) +
        '</summary><ul>' +
        x.duties.map((d) => '<li>' + escapeHtml(t(d)) + '</li>').join('') +
        '</ul><div class="experience-tools"><b>' +
        t(p('Tecnologias e áreas', 'Technologies and areas')) +
        '</b><span>' +
        x.skills.map(escapeHtml).join(' · ') +
        '</span></div></details></article>',
    )
    .join('');
}
function renderStack() {
  el('stackGrid').innerHTML = stackData
    .map(
      (x, i) =>
        '<article class="panel stack-card"><span class="tag ' +
        (x.kind === 'professional' || (!x.kind && i < 2)
          ? 'green'
          : x.kind === 'personal'
            ? 'blue'
            : 'amber') +
        '">' +
        t(x.tag) +
        '</span><h3>' +
        t(x.title) +
        '</h3>' +
        skillList(x.skills) +
        '</article>',
    )
    .join('');
}
function renderDetail() {
  const x = projects.find((p) => p.id === activeProject);
  if (!x) return;
  el('detailContent').innerHTML =
    label(x) +
    '<h2>' +
    t(x.title) +
    '</h2><p>' +
    t(x.description) +
    '</p>' +
    (window.interactiveDiagram ? window.interactiveDiagram(x) : diagram(x)) +
    '<h3>' +
    t(p('Contexto', 'Context')) +
    '</h3><p>' +
    t(x.context) +
    '</p><h3>' +
    t(p('Minha contribuição', 'My contribution')) +
    '</h3><p>' +
    t(x.work) +
    '</p><h3>' +
    t(p('Aprendizado e estado atual', 'Learnings and current status')) +
    '</h3><p>' +
    t(x.result) +
    '</p>' +
    skillList(x.skills) +
    '<div class="note">' +
    t(
      x.note ||
        p(
          'Diagrama ilustrativo. Não contém IPs, credenciais, topologias reais ou dados internos.',
          'Illustrative diagram. No IPs, credentials, real topologies or internal data.',
        ),
    ) +
    '</div>';
}
function renderGithub() {
  el('githubStatus').textContent = t(
    repoState === 'loading'
      ? p('Consultando repositórios públicos…', 'Loading public repositories…')
      : repoState === 'success'
        ? p('Repositórios públicos · GitHub API', 'Public repositories · GitHub API')
        : repoState === 'snapshot'
          ? p(
              'Repositórios públicos · Lista verificada em 15/12/2026 (API indisponível).',
              'Public repositories · List verified Dec 15, 2026 (API unavailable).',
            )
          : p(
              'Consulta indisponível. Acesse o perfil no GitHub.',
              'Live data unavailable. Visit the GitHub profile.',
            ),
  );
  el('repos').innerHTML = repoData?.length
    ? repoData
        .map(
          (r) =>
            '<a class="repo" href="https://github.com/LeonardoSantos01/' +
            encodeURIComponent(r.name) +
            '" target="_blank" rel="noopener"><b>' +
            escapeHtml(r.name) +
            '</b><p>' +
            escapeHtml(r.description || t(p('Repositório público', 'Public repository'))) +
            '</p><small>' +
            escapeHtml(r.language || 'GitHub') +
            (Number.isFinite(r.stargazers_count) ? ' · ★ ' + Number(r.stargazers_count) : '') +
            '</small></a>',
        )
        .join('')
    : repoState === 'success'
      ? '<p>' +
        t(p('Nenhum repositório público disponível.', 'No public repositories available.')) +
        '</p>'
      : '';
}
function render() {
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('[data-t]').forEach((x) => {
    if (words[x.dataset.t]) x.innerHTML = t(words[x.dataset.t]);
  });
  el('language').innerHTML = lang === 'pt' ? 'PT <span>/ EN</span>' : '<span>PT /</span> EN';
  el('language').setAttribute(
    'aria-label',
    lang === 'pt' ? 'Switch to English' : 'Mudar para português',
  );
  el('menu').setAttribute('aria-label', lang === 'pt' ? 'Abrir menu' : 'Open navigation');
  el('close').setAttribute('aria-label', lang === 'pt' ? 'Fechar' : 'Close');
  renderProjects();
  renderTimeline();
  renderStack();
  renderGithub();
  if (activeProject) renderDetail();
}
el('language').addEventListener('click', () => {
  lang = lang === 'pt' ? 'en' : 'pt';
  try {
    localStorage.setItem('portfolio-lang', lang);
  } catch {}
  render();
});
el('filters').addEventListener('click', (e) => {
  const b = e.target.closest('[data-filter]');
  if (b) {
    filter = b.dataset.filter;
    renderProjects();
    el('filters')
      .querySelector('[data-filter="' + filter + '"]')
      .focus();
  }
});
el('projectGrid').addEventListener('click', (e) => {
  const b = e.target.closest('[data-project]');
  if (b) {
    activeProject = b.dataset.project;
    renderDetail();
    el('detail').showModal();
    el('close').focus();
  }
});
el('close').addEventListener('click', () => el('detail').close());
el('detail').addEventListener('click', (e) => {
  if (e.target === el('detail')) el('detail').close();
});
el('detail').addEventListener('close', () => {
  const trigger = el('projectGrid').querySelector('[data-project="' + activeProject + '"]');
  activeProject = null;
  trigger?.focus();
});
el('menu').addEventListener('click', () => {
  const open = el('nav').classList.toggle('open');
  el('menu').setAttribute('aria-expanded', String(open));
});
el('nav').addEventListener('click', (e) => {
  if (e.target.closest('a')) {
    el('nav').classList.remove('open');
    el('menu').setAttribute('aria-expanded', 'false');
  }
});
render();
const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), 8500);
fetch('https://api.github.com/users/LeonardoSantos01/repos?sort=updated&per_page=6', {
  signal: controller.signal,
})
  .then((r) => {
    if (!r.ok) throw Error(r.status);
    return r.json();
  })
  .then((data) => {
    if (!Array.isArray(data)) throw Error('invalid');
    repoData = data;
    repoState = 'success';
    renderGithub();
  })
  .catch(async () => {
    try {
      const res = await fetch('repos-snapshot.json');
      if (!res.ok) throw Error('unavailable');
      const data = await res.json();
      if (!Array.isArray(data.repositories)) throw Error('invalid');
      repoData = data.repositories;
      repoState = 'snapshot';
    } catch {
      repoState = 'unavailable';
    }
    renderGithub();
  })
  .finally(() => clearTimeout(timeout));

export interface SemesterCycle {
  number: string;
  title: string;
  focus: string;
  subjects: string[];
  completed: boolean;
}

export interface SkillGroup {
  category: string;
  subtitle: string;
  items: { name: string; highlight?: boolean }[];
}

export const profile = {
  name: 'Gustavo Toledo',
  shortName: 'GT',
  role: 'Desenvolvedor Full Stack',
  headlineTag: 'Formado em DSM • FATEC Cotia (2026)',
  location: 'Cotia, SP — Brasil',
  availability: 'Aberto a oportunidades CLT, PJ e projetos sob medida',
  email: 'guhh03odelot@gmail.com',
  github: 'https://github.com/gustavo03toledo',
  linkedin: 'https://www.linkedin.com/in/gustavo-toledo-4b3018259',
  graduation: {
    degree: 'Tecnólogo em Desenvolvimento de Software Multiplataforma',
    institution: 'FATEC Cotia',
    completionDate: 'Julho de 2026',
    status: 'Graduação Concluída',
    completedSemesters: 6,
    totalSemesters: 6,
    summary:
      'Formação superior completa em engenharia de software, arquitetura web e mobile, bancos de dados relacionais e NoSQL, computação em nuvem, qualidade de testes e gestão ágil — somada à experiência prática de estágio na própria unidade criando o SGE-FATEC.',
  },
  hero: {
    eyebrow: 'Graduado na FATEC Cotia • Full Stack & Automação',
    titleLine1: 'Transformo rotinas',
    titleAccent: 'complexas',
    titleLine2: 'em software claro e em produção.',
    description:
      'Sou Gustavo Toledo, Tecnólogo em Desenvolvimento de Software Multiplataforma formado pela FATEC Cotia. Desenho e coloco em operação sistemas reais — do SGE-FATEC (~900 documentos de estágio/ano) e automações de secretaria escolar até vitrines dinâmicas integradas ao Google Drive e aplicativos mobile.',
  },
  story: {
    title: 'De processos manuais ao software que resolve de verdade',
    paragraphs: [
      'Antes de escrever a primeira linha de código, eu já era inquieto com processos lentos, planilhas desalinhadas e fluxos dependentes de e-mails manuais. Essa leitura prática de operação guiou minha entrada na tecnologia e continua moldando cada sistema que desenho hoje.',
      'Em julho de 2026 concluí minha graduação em Desenvolvimento de Software Multiplataforma na FATEC Cotia — seis ciclos intensos passando por algoritmos, bancos de dados, desenvolvimento web e mobile, computação em nuvem, qualidade de testes e engenharia de software. Durante o estágio na própria FATEC, criei o SGE-FATEC para centralizar cerca de 900 documentos anuais de estágio sob a Lei nº 11.788/08.',
      'Hoje, o meu diferencial está em fechar o ciclo inteiro: ouvir quem opera a rotina na ponta, respeitar privacidade e governança de dados (LGPD) e entregar soluções sustentáveis com React, TypeScript, Node.js, React Native e automações serverless sem desperdício de infraestrutura.',
    ],
    principles: [
      {
        index: '01',
        title: 'Software para gente real',
        description:
          'Se uma coordenação acadêmica, secretaria escolar ou lojista consegue operar o sistema sem depender de suporte diário, a arquitetura cumpriu o seu papel.',
      },
      {
        index: '02',
        title: 'Manutenção enxuta e custo inteligente',
        description:
          'Escolho a ferramenta certa para o contexto — desde bancos SQL/NoSQL até arquiteturas serverless e APIs do Google Workspace com alta confiabilidade operacional.',
      },
      {
        index: '03',
        title: 'Rigor técnico & responsabilidade com dados',
        description:
          'Tipagem estrita, algoritmos fundamentados, testes automatizados e atenção rigorosa à segurança e conformidade (LGPD e Lei nº 11.788/08).',
      },
    ],
  },
  metrics: [
    { value: '6/6', label: 'Ciclos FATEC', detail: 'Formado em Jul/2026' },
    { value: '~900', label: 'Docs/Ano', detail: 'Automatizados no SGE-FATEC' },
    { value: '7', label: 'Cases Reais', detail: 'Institucionais, Finanças & Web' },
    { value: '100%', label: 'Foco Prático', detail: 'Do problema à produção' },
  ],
};

export const stackRibbonRow1 = [
  'React 19',
  'TypeScript',
  'JavaScript ES6+',
  'Tailwind CSS',
  'Vite',
  'Node.js',
  'Express',
  'React Native',
  'Expo',
];

export const stackRibbonRow2 = [
  'Google Apps Script',
  'Google Drive API',
  'Gmail API',
  'Google Sheets',
  'PostgreSQL',
  'MySQL',
  'MongoDB',
  'Vercel Serverless',
  'Vitest',
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Front-End & Experiência',
    subtitle: 'Interfaces responsivas, acessíveis e com foco em clareza operacional',
    items: [
      { name: 'React / React 19', highlight: true },
      { name: 'TypeScript', highlight: true },
      { name: 'Tailwind CSS', highlight: true },
      { name: 'JavaScript (ES6+)' },
      { name: 'Vite' },
      { name: 'HTML5 & CSS3 / Sass' },
      { name: 'Framer Motion' },
      { name: 'Design Mobile-First' },
    ],
  },
  {
    category: 'Back-End & Automação Institucional',
    subtitle: 'APIs limpas, proxies serverless e integrações de custo zero de infraestrutura',
    items: [
      { name: 'Node.js', highlight: true },
      { name: 'Google Apps Script (clasp)', highlight: true },
      { name: 'Google Drive & Gmail API', highlight: true },
      { name: 'Express & APIs REST' },
      { name: 'Vercel Serverless Functions' },
      { name: 'Arquitetura MVC' },
      { name: 'PDF.js (Extração Client-Side)' },
    ],
  },
  {
    category: 'Mobile & Multiplataforma',
    subtitle: 'Aplicativos fluidos para Android, iOS e Web com base única',
    items: [
      { name: 'React Native', highlight: true },
      { name: 'Expo', highlight: true },
      { name: 'React Navigation' },
      { name: 'Axios & Consuming REST' },
      { name: 'UX Mobile-First' },
    ],
  },
  {
    category: 'Dados, Qualidade & Fluxo',
    subtitle: 'Persistência confiável, versionamento e entrega contínua',
    items: [
      { name: 'PostgreSQL', highlight: true },
      { name: 'MySQL' },
      { name: 'MongoDB' },
      { name: 'Google Sheets (Base Estruturada)' },
      { name: 'Vitest & Testes de Software' },
      { name: 'Git & GitHub' },
      { name: 'Scrum & Kanban' },
    ],
  },
];

export const academicCycles: SemesterCycle[] = [
  {
    number: '01',
    title: '1º Ciclo — Fundamentos & Lógica',
    focus: 'Base computacional, web inicial e modelagem de dados',
    completed: true,
    subjects: [
      'Algoritmo e Lógica de Programação',
      'Desenvolvimento Web I',
      'Design Digital',
      'Engenharia de Software I',
      'Modelagem de Banco de Dados',
      'Sistemas Operacionais e Redes',
    ],
  },
  {
    number: '02',
    title: '2º Ciclo — Estruturas & SQL',
    focus: 'Estruturas de dados, bancos relacionais e arquitetura web',
    completed: true,
    subjects: [
      'Técnica de Programação I',
      'Desenvolvimento Web II',
      'Matemática para Computação',
      'Engenharia de Software II',
      'Banco de Dados Relacional',
      'Estrutura de Dados',
    ],
  },
  {
    number: '03',
    title: '3º Ciclo — Ágil, NoSQL & IHC',
    focus: 'Gestão ágil de projetos, bancos não relacionais e usabilidade',
    completed: true,
    subjects: [
      'Técnica de Programação II',
      'Desenvolvimento Web III',
      'Álgebra Linear',
      'Gestão Ágil de Projetos de Software',
      'Banco de Dados Não Relacional',
      'Interação Humano-Computador',
      'Inglês I',
    ],
  },
  {
    number: '04',
    title: '4º Ciclo — Mobile, CI/CD & UX',
    focus: 'Entrega contínua, dispositivos móveis, IoT e experiência do usuário',
    completed: true,
    subjects: [
      'Integração e Entrega Contínua',
      'Laboratório de Desenvolvimento Web',
      'Internet das Coisas e Aplicações',
      'Programação para Dispositivos Móveis I',
      'Estatística Aplicada',
      'Experiência do Usuário',
      'Inglês II',
    ],
  },
  {
    number: '05',
    title: '5º Ciclo — Nuvem, Segurança & IA',
    focus: 'Cloud computing, aprendizagem de máquina e desenvolvimento seguro',
    completed: true,
    subjects: [
      'Computação em Nuvem I',
      'Aprendizagem de Máquina',
      'Laboratório de Desenvolvimento Móvel',
      'Programação para Dispositivos Móveis II',
      'Segurança no Des. de Aplicações',
      'Fundamentos da Redação Técnica',
      'Inglês III',
    ],
  },
  {
    number: '06',
    title: '6º Ciclo — Conclusão & Multiplataforma',
    focus: 'Qualidade de software, mineração de dados, NLP e laboratório final',
    completed: true,
    subjects: [
      'Computação em Nuvem II',
      'Processamento de Linguagem Natural',
      'Laboratório de Des. Multiplataforma',
      'Mineração de Dados',
      'Qualidade e Testes de Software',
      'Ética Profissional e Patente',
      'Inglês IV',
    ],
  },
];

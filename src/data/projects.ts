export type ProjectCategory =
  | 'Todos'
  | 'Automação'
  | 'Full Stack'
  | 'Front-End'
  | 'Mobile';

export type PreviewVariant =
  | 'sge-fatec'
  | 'controle-financeiro'
  | 'sbf-panorama'
  | 'chamada-escolar'
  | 'amigo-secreto'
  | 'catalogo-calcados'
  | 'tokstok-mobile';

export interface ProjectModule {
  title: string;
  badge: string;
  description: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'Todos'>;
  tags: string[];
  year: string;
  status: 'Em Produção' | 'Uso Interno' | 'Mobile';
  featured: boolean;
  flagship?: boolean;
  restrictedAccess?: boolean;
  hasInteractiveDemo?: boolean;
  privacyNote?: string;
  liveUrl?: string;
  repoUrl: string;
  extraRepoUrl?: { label: string; url: string };
  preview: PreviewVariant;
  accent: string;
  summary: string;
  challenge: string;
  solution: string;
  highlights: string[];
  modules?: ProjectModule[];
  architecture: { label: string; value: string }[];
  impact: string;
}

export const projects: Project[] = [
  {
    slug: 'sge-fatec-gestao-estagios',
    index: '01',
    title: 'SGE-FATEC — Gestão de Estágios',
    shortTitle: 'SGE-FATEC',
    tagline:
      'Sistema web que centralizou ~900 documentos de estágio por ano na FATEC Cotia, alinhado à Lei nº 11.788/08.',
    category: 'Automação',
    tags: [
      'JavaScript',
      'HTML5',
      'CSS3',
      'Google Apps Script',
      'Google Sheets',
      'Google Drive API',
      'Gmail API',
    ],
    year: '2026',
    status: 'Uso Interno',
    featured: true,
    flagship: true,
    restrictedAccess: true,
    hasInteractiveDemo: true,
    privacyNote:
      'Sistema em uso na FATEC Cotia. Por conter dados acadêmicos (LGPD), o acesso real é restrito — teste o fluxo abaixo com dados fictícios.',
    repoUrl: 'https://github.com/gustavo03toledo/SGE-FATEC',
    preview: 'sge-fatec',
    accent: '#D4A373',
    summary:
      'Aplicação web criada durante o estágio na FATEC Cotia para substituir o fluxo manual de e-mails e planilhas de cerca de 900 documentos anuais por um portal centralizado, rastreável e alinhado à Lei nº 11.788/08.',
    challenge:
      'A gestão de estágios da unidade operava manualmente via trocas de e-mails e controle paralelo em planilhas para cerca de 900 documentos por ano, exigindo downloads constantes, validações dispersas e gerando retrabalho e risco de perda de prazos.',
    solution:
      'Construí uma aplicação web em Google Apps Script sem custo de infraestrutura, integrando Google Sheets como base estruturada, Google Drive API para arquivamento automático e Gmail API para notificações de aprovação e pendências.',
    highlights: [
      'Portal do Aluno para envio padronizado de termos, aditivos e relatórios com acompanhamento de status em tempo real.',
      'Dashboard Administrativa para triagem, deferimentos/indeferimentos, filtros rápidos e controle de prazos regimentais.',
      'Notificações automáticas por e-mail (Gmail API) a cada aprovação, devolução ou pendência documental.',
      'Catalogação e arquivamento estruturado no Google Drive sem downloads manuais.',
    ],
    modules: [
      {
        title: 'Portal do Aluno',
        badge: 'Discente',
        description:
          'Envio padronizado de termos, aditivos e relatórios com acompanhamento transparente de cada etapa.',
      },
      {
        title: 'Dashboard Administrativa',
        badge: 'Triagem',
        description:
          'Controle de deferimentos, indeferimentos, filtros avançados e prazos conforme a Lei nº 11.788/08.',
      },
      {
        title: 'Notificações Automáticas',
        badge: 'Gmail API',
        description:
          'Disparo automático de e-mails informando discentes sobre aprovações e pendências.',
      },
      {
        title: 'Arquivo Estruturado',
        badge: 'Drive API',
        description:
          'Organização automática de todos os PDFs enviados diretamente nas pastas institucionais.',
      },
    ],
    architecture: [
      { label: 'Interface', value: 'JavaScript, HTML5 e CSS3' },
      { label: 'Backend', value: 'Google Apps Script' },
      { label: 'Dados & Arquivos', value: 'Google Sheets + Drive API' },
      { label: 'Norma & E-mail', value: 'Gmail API • Lei nº 11.788/08' },
    ],
    impact:
      'Centralizou todo o fluxo de ~900 documentos/ano, eliminou controles paralelos e trouxe agilidade e conformidade legal para a secretaria.',
  },
  {
    slug: 'controle-financeiro-pessoal-familiar',
    index: '02',
    title: 'Controle Financeiro',
    shortTitle: 'Controle Financeiro',
    tagline:
      'Execução de caixa, cartões de crédito parcelados, divisão de contas para casal e sincronização resiliente com Google Sheets.',
    category: 'Full Stack',
    tags: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Google Apps Script',
      'Google Sheets',
      'Optimistic UI',
    ],
    year: '2026',
    status: 'Uso Interno',
    featured: true,
    restrictedAccess: true,
    hasInteractiveDemo: true,
    privacyNote:
      'Sistema ativo de uso pessoal e familiar. Por conter dados financeiros privados (LGPD), o ambiente real é restrito — interaja com a demonstração abaixo.',
    repoUrl: 'https://github.com/gustavo03toledo/CONTROLE-FINANCEIRO',
    preview: 'controle-financeiro',
    accent: '#10B981',
    summary:
      'Aplicação financeira que transforma o Google Sheets em um app ágil para execução de caixa, controle de cartões parcelados, visão anual e divisão de contas entre casais — com cálculos imediatos no navegador (Optimistic UI) e fila Outbox idempotente.',
    challenge:
      'Controlar orçamento familiar, faturas parceladas e divisão de despesas direto em planilhas é lento no celular, sujeito a erros de fórmula e dependente da latência do servidor a cada clique.',
    solution:
      'Desenvolvi o front-end em React + Vite + Recharts com um motor financeiro client-side que recalcula tudo instantaneamente, enfileirando mutações em segundo plano via Outbox persistida no localStorage com requestId idempotente.',
    highlights: [
      'Motor financeiro no cliente com Optimistic UI recalculando Caixa Real, Saldo Projetado e Taxa de Reserva instantaneamente.',
      'Fila Outbox persistida em localStorage com requestId único, retry automático e recuperação sem duplicar lançamentos.',
      'Gestão híbrida de cartões combinando fatura fechada, compras parceladas e detecção automática de diferença não detalhada.',
      'Divisão de contas para casais (individual ou 50/50) com baixa em lote e resumo pronto para WhatsApp.',
    ],
    modules: [
      {
        title: 'Dashboard & Caixa',
        badge: 'Recharts',
        description:
          'KPIs de Caixa Real, Saldo Projetado, Reservas e gráficos de fluxo anual e despesas por categoria.',
      },
      {
        title: 'Cartões Híbridos',
        badge: 'Parcelas',
        description:
          'Controle de limite, fatura em lote, compras parceladas e alerta de discrepância não detalhada.',
      },
      {
        title: 'Divisão Casal',
        badge: 'WhatsApp',
        description:
          'Separação de despesas por pessoa ou 50/50 com quitação em lote e resumo pronto para envio.',
      },
      {
        title: 'Visão Anual & Escopo',
        badge: '12 Meses',
        description:
          'Tabela expansível por mês com modal que escolhe editar apenas o mês atual ou replicar para futuros.',
      },
      {
        title: 'Motor Client-Side',
        badge: 'Optimistic UI',
        description:
          'Regras espelhadas no navegador para resposta imediata sem travar esperando a planilha.',
      },
      {
        title: 'Fila Outbox',
        badge: 'Idempotente',
        description:
          'Sincronização em segundo plano com retry automático e proteção contra duplicidade.',
      },
    ],
    architecture: [
      { label: 'Frontend', value: 'React 18 + Vite + Tailwind + Recharts' },
      { label: 'Estado', value: 'Context API + Optimistic UI + Outbox' },
      { label: 'Backend', value: 'Google Apps Script + Sheets' },
      { label: 'HTTP', value: 'POST text/plain (zero preflight)' },
    ],
    impact:
      'Uniu a fluidez de um app moderno à praticidade do Google Sheets com sincronização resiliente e visão clara do caixa familiar.',
  },
  {
    slug: 'sbf-panorama-gestao-escolar',
    index: '03',
    title: 'Gestão Escolar & Bolsa Família',
    shortTitle: 'Gestão Escolar',
    tagline:
      'Transformou dias de conferência manual em planilhas e PDFs em minutos de trabalho automatizado para a secretaria escolar.',
    category: 'Automação',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel Serverless', 'Google Apps Script', 'PDF.js'],
    year: '2026',
    status: 'Uso Interno',
    featured: true,
    restrictedAccess: true,
    hasInteractiveDemo: true,
    privacyNote:
      'Sistema ativo em secretaria escolar. Por conter dados pessoais de alunos e famílias (LGPD), o acesso real é restrito — teste o fluxo abaixo com dados fictícios.',
    repoUrl: 'https://github.com/gustavo03toledo/gestaoescolarjardimpanorama',
    extraRepoUrl: {
      label: 'Versão Cotia',
      url: 'https://github.com/gustavo03toledo/SistemaBolsaFamilia-Cotia',
    },
    preview: 'sbf-panorama',
    accent: '#D4A373',
    summary:
      'Plataforma web criada para eliminar o trabalho braçal da secretaria escolar. O que antes levava dias de conferência manual — cruzar PDFs do Bolsa Família com dezenas de planilhas de chamada, manter listas de alunos atualizadas e preencher declarações uma por uma — passou a ser feito em poucos minutos.',
    challenge:
      'A cada bimestre, a equipe da secretaria precisava abrir o PDF oficial do Bolsa Família e procurar centenas de alunos manualmente em dezenas de planilhas de chamada (uma por sala), somando faltas na mão para checar quem atingiu a frequência mínima. Além disso, atualizar as listas de turma sempre que algum aluno entrava ou era transferido e digitar declarações escolares uma a uma consumia dias inteiros e gerava alto risco de erro humano.',
    solution:
      'Construí uma aplicação web em React + TypeScript conectada às planilhas da escola no Google Drive via Google Apps Script. O funcionário apenas envia o PDF oficial no navegador: o sistema lê os nomes automaticamente, cruza com todas as turmas, calcula percentuais de presença, compara listas de matrícula para apontar entradas/saídas e gera declarações prontas para imprimir em folha A4.',
    highlights: [
      'Conferência do Bolsa Família em minutos: lê o PDF oficial no navegador, cruza com todas as turmas e destaca automaticamente alunos abaixo da frequência mínima (60% no Infantil e 75% no Fundamental).',
      'Memória inteligente entre bimestres: ajustes manuais de vínculo ficam salvos para o sistema já reconhecer o aluno automaticamente nos ciclos seguintes.',
      'Declarações A4 prontas em 1 clique: gera Matrícula, Transferência, Frequência com faltas mês a mês e Conclusão (inclusive em lote para a turma inteira) já no papel timbrado da escola.',
      'Atualização automática das listas de turma: compara o relatório oficial de matrículas com as planilhas da escola, apontando na hora novos alunos, transferências e trocas de sala.',
    ],
    modules: [
      {
        title: 'Conferência Bolsa Família',
        badge: 'PDF Automático',
        description:
          'Lê o PDF do programa no navegador, cruza com as chamadas de todas as salas e aponta quem está abaixo da frequência mínima sem contar faltas na mão.',
      },
      {
        title: 'Declarações em Folha A4',
        badge: 'Individual ou Lote',
        description:
          'Preenche automaticamente nome, registro escolar, turma, horário e faltas mês a mês no papel timbrado — inclusive gerando toda uma turma de uma vez.',
      },
      {
        title: 'Atualização de Listas de Turma',
        badge: 'Relatório × Planilhas',
        description:
          'Compara o relatório oficial de alunos matriculados com as planilhas internas da escola, destacando quem chegou, mudou de sala ou foi transferido.',
      },
      {
        title: 'Resumo Geral da Escola',
        badge: 'Visão Consolidada',
        description:
          'Consolida automaticamente o total de alunos ativos, transferidos e a distribuição por etapa e turno sem precisar somar planilha por planilha.',
      },
    ],
    architecture: [
      { label: 'Frontend', value: 'React + TypeScript + Tailwind' },
      { label: 'Proxy', value: 'Vercel Serverless (/api/gas)' },
      { label: 'Backend', value: 'Google Apps Script + Drive/Sheets' },
      { label: 'Leitura de PDF', value: 'pdfjs-dist (no navegador)' },
    ],
    impact:
      'Reduziu de dias para minutos as rotinas mais repetitivas da secretaria escolar, eliminando retrabalho manual, erros de digitação e conferências linha por linha.',
  },
  {
    slug: 'chamada-escolar-jd-panorama',
    index: '04',
    title: 'Chamada Escolar',
    shortTitle: 'Chamada Escolar',
    tagline:
      'Controle diário de frequência escolar Mobile-First sincronizado automaticamente com turmas no Google Drive.',
    category: 'Automação',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Google Apps Script', 'Google Sheets', 'Mobile-First'],
    year: '2026',
    status: 'Uso Interno',
    featured: false,
    restrictedAccess: true,
    hasInteractiveDemo: true,
    privacyNote:
      'Aplicação ativa para lançamento de frequência escolar. Por exibir listas nominais de alunos (LGPD), o acesso real é restrito — teste a demonstração abaixo.',
    repoUrl: 'https://github.com/gustavo03toledo/appchamada-jdpanorama',
    preview: 'chamada-escolar',
    accent: '#10B981',
    summary:
      'Aplicação Mobile-First e Desktop feita para professores registrarem presenças em segundos, sincronizando turmas e movimentações diretamente das planilhas da Lista Piloto no Google Drive.',
    challenge:
      'Professores precisavam lançar frequência rapidamente pelo celular sem sistemas burocráticos, mantendo as planilhas mensais organizadas e atualizadas com transferências.',
    solution:
      'Monorepo com React/Vite na Vercel e Google Apps Script (clasp), sincronizando automaticamente a lista de alunos, bloqueando movimentados e gravando cada chamada na aba mensal da turma.',
    highlights: [
      'Interface simples e direta, desenhada para uso rápido em celular.',
      'Sincronização automática das turmas e bloqueio de alunos transferidos (TR, TRAN, BXTR).',
      'Criação automática de planilhas mensais no Drive com abas separadas por sala.',
      'Zero custo de banco externo, aproveitando o Google Workspace da escola.',
    ],
    architecture: [
      { label: 'Frontend', value: 'React + Vite + Tailwind' },
      { label: 'Backend', value: 'Google Apps Script (clasp)' },
      { label: 'Dados', value: 'Google Drive & Sheets' },
      { label: 'Deploy', value: 'Vercel' },
    ],
    impact:
      'Tornou a chamada diária ágil no celular mantendo o consolidado oficial sempre atualizado.',
  },
  {
    slug: 'sorteador-amigo-secreto',
    index: '05',
    title: 'Amigo Secreto',
    shortTitle: 'Amigo Secreto',
    tagline:
      'Sorteador 100% client-side com algoritmo de grafos (Kuhn), links sigilosos por hash e envio direto no WhatsApp.',
    category: 'Front-End',
    tags: ['React 19', 'TypeScript', 'Tailwind v4', 'Vitest', 'Algoritmos', 'Crypto API'],
    year: '2026',
    status: 'Em Produção',
    featured: true,
    liveUrl: 'https://sorteador-amigo-secreto-ivory.vercel.app',
    repoUrl: 'https://github.com/gustavo03toledo/SORTEADOR-AMIGO-SECRETO',
    preview: 'amigo-secreto',
    accent: '#A83244',
    summary:
      'Aplicação stateless de Amigo Secreto onde nem o organizador vê quem tirou quem. Valida restrições de casais/duplas matematicamente em tempo real e revela o resultado em links individuais protegidos.',
    challenge:
      'Sorteadores comuns exigem cadastro, expõem os pares ao organizador ou travam em loops quando existem restrições entre participantes.',
    solution:
      'Engine client-side com emparelhamento bipartido (algoritmo de Kuhn em O(V·E)), Fisher-Yates com crypto.getRandomValues e payloads ofuscados em Base64 URL-safe com checksum no hash da URL.',
    highlights: [
      'Validação em tempo real (Algoritmo de Kuhn) detectando combinações impossíveis antes do sorteio.',
      'Sorteio imparcial com crypto.getRandomValues, heurística MRV e testes unitários em Vitest.',
      'Importação rápida colando listas direto do WhatsApp.',
      'Tela anti-curiosos com revelação sob toque, botão ocultar e compartilhamento pronto.',
    ],
    architecture: [
      { label: 'Frontend', value: 'React 19 + TypeScript + Tailwind v4' },
      { label: 'Algoritmos', value: 'Kuhn + Fisher-Yates + MRV' },
      { label: 'Estado', value: 'Stateless Base64 + Checksum' },
      { label: 'Testes', value: 'Vitest' },
    ],
    impact:
      'Une precisão algorítmica com uma experiência leve, rápida e sem cadastros no celular.',
  },
  {
    slug: 'catalogo-dinamico-calcados',
    index: '06',
    title: 'Catálogo de Calçados',
    shortTitle: 'Catálogo Calçados',
    tagline:
      'Vitrine Mobile-First alimentada automaticamente pelo Google Drive com sacola persistida e pedido no WhatsApp.',
    category: 'Full Stack',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Google Drive', 'Apps Script API', 'WhatsApp'],
    year: '2026',
    status: 'Em Produção',
    featured: true,
    liveUrl: 'https://catalogo-calcados-loja.vercel.app',
    repoUrl: 'https://github.com/gustavo03toledo/catalogo-calcados',
    preview: 'catalogo-calcados',
    accent: '#E0B07B',
    summary:
      'Vitrine digital de varejo sem painel administrativo complexo: a lojista adiciona ou remove fotos nas pastas do Google Drive pelo celular e o catálogo atualiza automaticamente.',
    challenge:
      'Pequenos lojistas abandonam catálogos online quando precisam cadastrar manualmente fotos, SKUs e estoque em sistemas tradicionais.',
    solution:
      'Usei o Google Drive como CMS dinâmico servido por uma API em Google Apps Script com CacheService, conectado a um front-end React com sacola em localStorage e envio para o WhatsApp.',
    highlights: [
      'Zero manutenção de banco: atualizar produtos significa apenas subir ou apagar fotos no Drive.',
      'Consumo seguro de API Google Apps Script sem bloqueio de CORS.',
      'Sacola persistida em localStorage com numeração escolhida e link da foto no WhatsApp.',
      'Atualização de cache sob demanda via parâmetro ?refresh=true.',
    ],
    architecture: [
      { label: 'Frontend', value: 'React + Vite + Tailwind' },
      { label: 'CMS', value: 'Pastas do Google Drive' },
      { label: 'API', value: 'Google Apps Script + CacheService' },
      { label: 'Checkout', value: 'WhatsApp Deep Link' },
    ],
    impact:
      'Autonomia total de atualização pelo celular para a lojista com custo zero de infraestrutura.',
  },
  {
    slug: 'tokstok-mobile-estoque',
    index: '07',
    title: 'TokStok Mobile',
    shortTitle: 'TokStok Mobile',
    tagline:
      'Aplicativo React Native (Expo) + API REST Node.js para gestão de funcionários, produtos e movimentações de estoque.',
    category: 'Mobile',
    tags: ['React Native', 'Expo', 'Node.js', 'REST API', 'Axios', 'React Navigation'],
    year: '2025',
    status: 'Mobile',
    featured: false,
    repoUrl: 'https://github.com/gustavo03toledo/TOKSTOKfront',
    extraRepoUrl: {
      label: 'API Back-End',
      url: 'https://github.com/gustavo03toledo/tokstokApi',
    },
    preview: 'tokstok-mobile',
    accent: '#38BDF8',
    summary:
      'Solução multiplataforma (Android, iOS e Web) composta por app React Native (Expo) e API REST dedicada para cadastro de funcionários, produtos, alertas de estoque crítico e entradas/saídas.',
    challenge:
      'Registrar movimentações de estoque no dia a dia exige rapidez no celular, filtros por operação e visibilidade imediata de itens críticos.',
    solution:
      'Aplicativo mobile com navegação em stack, tema escuro legível, formulário rápido na tela inicial e integração via Axios com a API REST própria.',
    highlights: [
      'CRUD completo de funcionários e produtos com validações e feedback visual.',
      'Registro de ENTRADA, SAÍDA e AJUSTE com filtros por tipo.',
      'Listagem automática de produtos com estoque crítico.',
      'Compatível com Android, iOS e Web via Expo.',
    ],
    architecture: [
      { label: 'Mobile', value: 'React Native + Expo' },
      { label: 'HTTP', value: 'React Navigation + Axios' },
      { label: 'Back-End', value: 'API REST Node.js' },
      { label: 'UI', value: 'Dark responsiva multiplataforma' },
    ],
    impact:
      'Integração ponta a ponta entre aplicativo mobile multiplataforma e API REST própria.',
  },
];

export const projectCategories: ProjectCategory[] = [
  'Todos',
  'Automação',
  'Full Stack',
  'Front-End',
  'Mobile',
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

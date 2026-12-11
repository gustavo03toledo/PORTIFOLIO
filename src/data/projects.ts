export type ProjectCategory =
  | 'Todos'
  | 'Automação & Gestão'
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
  categoryLabel?: string;
  tags: string[];
  year: string;
  status: 'Em Produção' | 'Uso Institucional' | 'App Mobile' | 'Web App';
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
    title: 'SGE-FATEC — Sistema de Gestão de Estágios',
    shortTitle: 'SGE-FATEC',
    tagline:
      'Plataforma institucional que centralizou o ciclo de vida de ~900 documentos de estágio/ano na FATEC, alinhada à Lei nº 11.788/08.',
    category: 'Automação & Gestão',
    categoryLabel: 'Aplicação Web Full Stack • Automação Institucional',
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
    status: 'Uso Institucional',
    featured: true,
    flagship: true,
    restrictedAccess: true,
    hasInteractiveDemo: true,
    privacyNote:
      'Sistema institucional desenvolvido durante meu estágio na FATEC Cotia. Por tratar documentação acadêmica oficial e dados pessoais de estudantes e empresas concedentes (LGPD), o ambiente de produção permanece restrito à unidade.',
    repoUrl: 'https://github.com/gustavo03toledo/SGE-FATEC',
    preview: 'sge-fatec',
    accent: '#D4A373',
    summary:
      'Aplicação web full stack criada para substituir o controle manual de estágios da unidade — antes feito via trocas de e-mails e planilhas dispersas para cerca de 900 documentos por ano — por um fluxo centralizado, rastreável e em conformidade com as normativas acadêmicas e a Lei nº 11.788/08.',
    challenge:
      'A gestão de estágios da unidade operava manualmente via trocas de e-mails e controle paralelo em planilhas para cerca de 900 documentos anuais. O processo exigia downloads constantes, validações fragmentadas e respostas manuais, gerando retrabalho operacional e risco real de perda de prazos regimentais.',
    solution:
      'Projetei e construí uma aplicação web centralizada cobrindo todo o ciclo de vida do estágio em arquitetura sem custo de infraestrutura — unindo front-end web a Google Apps Script, Google Sheets como base estruturada, Google Drive API para arquivamento organizado e Gmail API para notificações automáticas.',
    highlights: [
      'Portal do Aluno: interface padronizada para envio de termos de compromisso, aditivos e relatórios com acompanhamento de status em tempo real.',
      'Dashboard Administrativa: painel de triagem para secretaria e coordenação com controle de deferimentos/indeferimentos, filtros avançados e monitoramento de prazos regimentais.',
      'Notificações Automáticas (Gmail API): disparo automático de e-mails mantendo os discentes atualizados a cada aprovação, devolução ou pendência documental.',
      'Gestão Estruturada de Arquivos (Google Drive API): catalogação e arquivamento automático dos documentos enviados em pastas organizadas, sem downloads manuais.',
    ],
    modules: [
      {
        title: 'Portal do Aluno',
        badge: 'Autoatendimento',
        description:
          'Envio padronizado de termos, aditivos e relatórios de estágio com acompanhamento transparente de cada etapa de análise.',
      },
      {
        title: 'Dashboard Administrativa',
        badge: 'Triagem & Prazos',
        description:
          'Painel central de deferimentos, indeferimentos, filtros avançados e monitoramento de prazos conforme a Lei nº 11.788/08.',
      },
      {
        title: 'Notificações Automáticas',
        badge: 'Gmail API',
        description:
          'Disparo automatizado de e-mails informando alunos sobre aprovações, ajustes necessários e atualizações de status.',
      },
      {
        title: 'Arquivo Estruturado',
        badge: 'Google Drive API',
        description:
          'Catalogação e organização automática de toda a documentação enviada diretamente nas pastas institucionais no Drive.',
      },
    ],
    architecture: [
      { label: 'Interface Web', value: 'JavaScript, HTML5 e CSS3' },
      { label: 'Backend / Automação', value: 'Google Apps Script (Serverless)' },
      { label: 'Dados & Arquivos', value: 'Google Sheets + Google Drive API' },
      { label: 'Comunicação & Norma', value: 'Gmail API • Lei nº 11.788/08' },
    ],
    impact:
      'Centralizou integralmente o fluxo de ~900 documentos/ano, eliminou controles paralelos em planilhas avulsas e trouxe conformidade legal e agilidade operacional para a secretaria e coordenação.',
  },
  {
    slug: 'controle-financeiro-pessoal-familiar',
    index: '02',
    title: 'Controle Financeiro — Execução de Caixa & Cartões',
    shortTitle: 'Controle Financeiro',
    tagline:
      'Aplicação financeira Full Stack com Optimistic UI, fila Outbox idempotente, gestão híbrida de cartões, gráficos Recharts e divisão de contas para casais.',
    category: 'Full Stack',
    categoryLabel: 'Aplicação Web Full Stack • Finanças & Engenharia de Estado',
    tags: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Google Apps Script',
      'Google Sheets',
      'Optimistic UI',
      'Outbox Pattern',
    ],
    year: '2026',
    status: 'Em Produção',
    featured: true,
    restrictedAccess: true,
    hasInteractiveDemo: true,
    privacyNote:
      'Aplicação ativa de uso pessoal e familiar para execução de caixa e controle financeiro. Por lidar com informações sensíveis de receitas, despesas, faturas de cartões e contas privadas (LGPD), o ambiente em produção e os dados reais não são expostos ao público.',
    repoUrl: 'https://github.com/gustavo03toledo/CONTROLE-FINANCEIRO',
    preview: 'controle-financeiro',
    accent: '#10B981',
    summary:
      'Sistema completo de controle financeiro pessoal e familiar que transforma planilhas do Google Sheets em um app ágil de execução de caixa, controle de pagamentos, cartões de crédito parcelados, projeção anual e acerto de contas entre casais — com motor de cálculo no cliente, sincronização resiliente via fila Outbox e Modo Demo embutido.',
    challenge:
      'Gerenciar orçamento doméstico, faturas parceladas de múltiplos cartões e divisão de despesas entre duas pessoas diretamente em planilhas é lento no celular, propenso a erros de fórmula e sofre com latência de rede quando cada clique depende de uma resposta síncrona do servidor.',
    solution:
      'Desenvolvi um front-end em React + Vite + Recharts com um motor financeiro client-side (calculations.js) que espelha 100% das regras do backend em Google Apps Script. Todas as alterações aplicam Optimistic UI instantânea e entram em uma fila Outbox persistida em localStorage com requestId idempotente, retry automático para falhas transitórias e comunicação POST sem bloqueio de CORS preflight.',
    highlights: [
      'Optimistic UI + Motor Financeiro no Cliente: recalcula na hora Caixa Real, Saldo Projetado, Total Já Pago, Falta Pagar, Taxa de Reserva e Mês da Virada antes mesmo do retorno da API.',
      'Fila Outbox Resiliente & Idempotente: enfileira mutações em segundo plano no localStorage com requestId único, retry automático (LOCK_TIMEOUT / falhas de rede) e banner não-bloqueante para reenviar sem nunca duplicar lançamentos.',
      'Gestão Híbrida de Cartões de Crédito: combina lançamento de fatura fechada (com edição em lote dos próximos meses) e despesas parceladas detalhadas por categoria, acusando automaticamente qualquer diferença não detalhada.',
      'Divisão de Contas para Casais + WhatsApp: atribuição individual ou 50/50 por despesa, filtros de pendências, baixa de pagamentos em lote e geração de resumo formatado pronto para envio direto no WhatsApp.',
      'Controle Inteligente de Recorrência: modal de decisão de escopo ao editar ou excluir valores, permitindo aplicar a mudança apenas no mês selecionado ou replicar para todos os meses futuros.',
      'Modo Demo Automático: quando a variável de API não está configurada, o app carrega um dataset completo de demonstração para navegação e testes imediatos.',
    ],
    modules: [
      {
        title: 'Dashboard & KPIs de Caixa',
        badge: 'Recharts',
        description:
          'Cards de Caixa Real, Saldo Projetado, Reservas e Execução de Pagamentos acompanhados por gráfico combinado anual e donut de despesas por categoria.',
      },
      {
        title: 'Cartões de Crédito Híbridos',
        badge: 'Parcelas & Limite',
        description:
          'Drawer dedicado por cartão com uso percentual do limite, fatura em lote para próximos meses, compras parceladas e detector de discrepâncias.',
      },
      {
        title: 'Divisão de Contas (Casal)',
        badge: 'WhatsApp Sync',
        description:
          'Organiza quem paga cada conta (Parceiro A, Parceiro B ou 50/50), permite quitação em lote e gera a mensagem consolidada pronta para o WhatsApp.',
      },
      {
        title: 'Visão Anual & Escopo',
        badge: 'Acordeão 12M',
        description:
          'Tabela anual expansível por categoria/mês com modal de escopo que escolhe entre editar apenas o mês atual ou propagar para meses futuros.',
      },
      {
        title: 'Motor Client-Side',
        badge: 'Optimistic UI',
        description:
          'Regras financeiras espelhadas no navegador para feedback imediato em cada clique, sem travar a interface esperando o Google Sheets.',
      },
      {
        title: 'Fila Outbox Idempotente',
        badge: 'Resiliência',
        description:
          'Sincronização em segundo plano com retry automático, proteção contra duplicidade por requestId e recuperação de falhas em 1 clique.',
      },
    ],
    architecture: [
      { label: 'Frontend & Gráficos', value: 'React 18 + Vite + Tailwind + Recharts' },
      { label: 'Estado & Resiliência', value: 'Context API + Optimistic UI + Outbox' },
      { label: 'Backend & Base', value: 'Google Apps Script + Google Sheets' },
      { label: 'Protocolo HTTP', value: 'POST text/plain (zero CORS preflight)' },
    ],
    impact:
      'Entregou velocidade de aplicativo nativo sobre a praticidade do Google Sheets, unindo rigor de engenharia distribuída (Outbox + idempotência) a uma rotina financeira familiar muito mais clara e sem atrito.',
  },
  {
    slug: 'sbf-panorama-gestao-escolar',
    index: '03',
    title: 'SBF Panorama — Gestão Escolar & Bolsa Família',
    shortTitle: 'SBF Panorama',
    tagline:
      'Automação completa de secretaria escolar, conferência do Bolsa Família, Lista Piloto (SED × Drive) e declarações em A4.',
    category: 'Automação & Gestão',
    categoryLabel: 'Automação & Gestão Escolar',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel Serverless', 'Google Apps Script', 'PDF.js'],
    year: '2026',
    status: 'Em Produção',
    featured: true,
    restrictedAccess: true,
    hasInteractiveDemo: true,
    privacyNote:
      'Sistema atualmente em uso operacional em ambiente escolar. Para garantir a proteção de dados sensíveis de alunos, registros escolares (R.A.) e famílias beneficiárias (NIS) conforme a LGPD, o acesso ao ambiente de produção não é aberto ao público.',
    repoUrl: 'https://github.com/gustavo03toledo/gestaoescolarjardimpanorama',
    extraRepoUrl: {
      label: 'Repositório Cotia',
      url: 'https://github.com/gustavo03toledo/SistemaBolsaFamilia-Cotia',
    },
    preview: 'sbf-panorama',
    accent: '#D4A373',
    summary:
      'Plataforma web em produção que unifica quatro rotinas críticas de secretaria escolar: conferência bimestral de frequência do Bolsa Família, emissão de declarações em papel timbrado A4 (inclusive em lote), cruzamento automático SED × Lista Piloto no Google Drive e geração do Quadro Escolar.',
    challenge:
      'Secretarias escolares perdiam dias inteiros conferindo manualmente PDFs do Bolsa Família contra dezenas de planilhas de diários no Google Drive, emitindo declarações uma a uma e conciliando movimentações da SED (transferências, remanejamentos e chegadas).',
    solution:
      'Criei um front-end em React + TypeScript conectado via Proxy Serverless na Vercel (/api/gas) a um backend em Google Apps Script que varre pastas inteiras do Drive, indexa turmas em lote e extrai dados de PDFs diretamente no navegador com pdfjs-dist.',
    highlights: [
      'Extração instantânea no navegador de PDFs oficiais do Bolsa Família (Nome, Nascimento, NIS e Responsável).',
      'Mesa de conferência Split-View com navegação por teclado (↑/↓), memória permanente por NIS e regra automática de 60% (Infantil) e 75% (Fundamental).',
      'Emissão de Declarações em folha A4 com papel timbrado oficial: Matrícula, Transferência, Frequência mês a mês e Conclusão em lote para a turma toda.',
      'Comparação automática entre relatórios PDF da SED e Listas Piloto no Drive, identificando movimentações (MS, BXTR, TRAN, REMA, ABAN).',
    ],
    architecture: [
      { label: 'Frontend', value: 'React + TypeScript + Tailwind CSS' },
      { label: 'Proxy / Deploy', value: 'Vercel Serverless (/api/gas)' },
      { label: 'Backend & Dados', value: 'Google Apps Script (clasp) + Drive/Sheets' },
      { label: 'Leitura de PDF', value: 'pdfjs-dist (100% no cliente)' },
    ],
    impact:
      'Reduziu drasticamente o tempo de conferência bimestral e padronizou a emissão de documentos escolares em uma interface feita para uso real da equipe administrativa.',
  },
  {
    slug: 'chamada-escolar-jd-panorama',
    index: '04',
    title: 'Chamada Escolar — Jd. Panorama',
    shortTitle: 'Chamada Escolar',
    tagline:
      'Controle de frequência escolar Mobile-First com sincronização automática de turmas e movimentações no Google Drive.',
    category: 'Automação & Gestão',
    categoryLabel: 'Automação Escolar Mobile-First',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Google Apps Script', 'Google Sheets', 'Mobile-First'],
    year: '2026',
    status: 'Em Produção',
    featured: false,
    restrictedAccess: true,
    hasInteractiveDemo: true,
    privacyNote:
      'Aplicação ativa no dia a dia escolar para lançamento de frequência. Por manipular listagens nominais de turmas e registros de presença de estudantes (LGPD), o acesso externo à produção permanece bloqueado.',
    repoUrl: 'https://github.com/gustavo03toledo/appchamada-jdpanorama',
    preview: 'chamada-escolar',
    accent: '#10B981',
    summary:
      'Sistema web Mobile-First e Desktop construído para professores e equipe escolar registrarem presenças com zero atrito, sincronizando automaticamente alunos e movimentações diretamente das planilhas da Lista Piloto no Google Drive.',
    challenge:
      'Professores precisavam lançar chamadas rapidamente pelo celular sem enfrentar sistemas burocráticos, enquanto a secretaria precisava manter planilhas mensais organizadas por turma e atualizadas com transferências.',
    solution:
      'Desenvolvi um monorepo (Front em React/Vite + Back em Google Apps Script via clasp) com interface limpa, textos diretos e sincronização em tempo real que ignora turmas AEE automaticamente e grava cada chamada na aba correspondente da planilha mensal.',
    highlights: [
      'UX pensada para usuários com pouca familiaridade digital: botões claros, fluxo linear e feedback imediato.',
      'Sincronização automática da pasta de Listas Piloto ao abrir o sistema, respeitando códigos e datas de movimentação (TR, TRAN, BXTR).',
      'Geração e organização automática de 1 planilha mensal no Google Drive com abas separadas por turma.',
      'Arquitetura sem custo de banco externo, aproveitando o ecossistema Google já adotado pela escola.',
    ],
    architecture: [
      { label: 'Frontend', value: 'React + Vite + Tailwind CSS + React Router' },
      { label: 'Backend', value: 'Google Apps Script versionado com clasp' },
      { label: 'Persistência', value: 'Google Drive & Google Sheets mensais' },
      { label: 'Hospedagem', value: 'Vercel (CI/CD via GitHub)' },
    ],
    impact:
      'Tornou o registro diário de frequência acessível em qualquer celular, mantendo os dados consolidados automaticamente nas planilhas oficiais.',
  },
  {
    slug: 'sorteador-amigo-secreto',
    index: '05',
    title: 'Sorteador de Amigo Secreto — Sigilo Absoluto',
    shortTitle: 'Amigo Secreto',
    tagline:
      'App 100% client-side com algoritmo de grafos (Kuhn), sigilo por URL hash e compartilhamento direto no WhatsApp.',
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
      'Aplicação stateless de Amigo Secreto onde nem mesmo o organizador consegue descobrir quem tirou quem. Suporta restrições de casais/duplas validadas matematicamente em tempo real e revela o resultado em links individuais protegidos contra curiosos.',
    challenge:
      'Sorteadores tradicionais exigem cadastro, salvam nomes em servidores ou expõem os pares ao organizador. Além disso, regras como "casais não podem se tirar" costumam quebrar sorteios simples em loops infinitos.',
    solution:
      'Projetei uma engine 100% client-side com emparelhamento bipartido máximo (algoritmo de Kuhn em O(V·E)) para validar impossibilidades antes do sorteio, Fisher-Yates com crypto.getRandomValues e payloads ofuscados em Base64 URL-safe com checksum no fragmento da URL.',
    highlights: [
      'Validação matemática instantânea (Algoritmo de Kuhn) detectando combinações impossíveis antes do sorteio.',
      'Sorteio imparcial com crypto.getRandomValues, backtracking com heurística MRV e testes unitários em Vitest.',
      'Importação inteligente colando listas direto do WhatsApp (limpa numerações e emojis automaticamente).',
      'Tela de espera anti-curiosos com revelação sob toque, botão "Ocultar novamente", confetes e compartilhamento pronto para WhatsApp.',
    ],
    architecture: [
      { label: 'Frontend', value: 'React 19 + TypeScript + Tailwind CSS v4' },
      { label: 'Algoritmos', value: 'Kuhn Bipartite Matching + Fisher-Yates + MRV' },
      { label: 'Sigilo / Estado', value: 'Stateless Base64 URL-safe + Checksum no hash' },
      { label: 'Qualidade', value: 'Testes automatizados com Vitest' },
    ],
    impact:
      'Combina rigor algorítmico com uma experiência leve, divertida e livre de cadastros, funcionando instantaneamente no celular.',
  },
  {
    slug: 'catalogo-dinamico-calcados',
    index: '06',
    title: 'Catálogo Dinâmico de Calçados',
    shortTitle: 'Catálogo Calçados',
    tagline:
      'Vitrine Mobile-First alimentada automaticamente pelo Google Drive com sacola persistida e checkout no WhatsApp.',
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
      'Catálogo digital de varejo desenvolvido para eliminar painéis administrativos complexos: a lojista apenas adiciona ou remove fotos nas pastas do Google Drive pelo celular e a vitrine atualiza categorias, modelos e numerações automaticamente.',
    challenge:
      'Pequenos comerciantes frequentemente abandonam catálogos online porque cadastrar SKU, estoque e fotos em sistemas tradicionais toma tempo demais no dia a dia da loja.',
    solution:
      'Transformei o próprio Google Drive em CMS dinâmico usando uma Web API em Google Apps Script com cache via CacheService, servindo um front-end React veloz com sacola persistida no localStorage e envio do pedido formatado com link da foto direto para o WhatsApp.',
    highlights: [
      'Zero manutenção de banco ou planilhas: gerenciar o estoque significa apenas arrastar fotos no Google Drive.',
      'Tratamento cuidadoso de redirecionamento HTTP 302 e CORS com Google Apps Script sem preflight bloqueado.',
      'Sacola de interesse persistida em localStorage com seleção de numeração e mensagem pronta para WhatsApp.',
      'Endpoint de invalidação sob demanda (?refresh=true) combinando velocidade de cache com atualização rápida.',
    ],
    architecture: [
      { label: 'Frontend', value: 'React + Vite + Tailwind CSS + Lucide' },
      { label: 'CMS / Storage', value: 'Pastas dinâmicas do Google Drive' },
      { label: 'API & Cache', value: 'Google Apps Script + CacheService' },
      { label: 'Conversão', value: 'Checkout direto via WhatsApp Deep Link' },
    ],
    impact:
      'Entregou autonomia total de atualização pelo celular para a lojista com custo de infraestrutura igual a zero.',
  },
  {
    slug: 'tokstok-mobile-estoque',
    index: '07',
    title: 'TokStok Mobile — Gestão de Estoque',
    shortTitle: 'TokStok Mobile',
    tagline:
      'Aplicativo React Native (Expo) + API REST Node.js para controle completo de funcionários, produtos e estoque.',
    category: 'Mobile',
    tags: ['React Native', 'Expo', 'Node.js', 'REST API', 'Axios', 'React Navigation'],
    year: '2025',
    status: 'App Mobile',
    featured: false,
    repoUrl: 'https://github.com/gustavo03toledo/TOKSTOKfront',
    extraRepoUrl: {
      label: 'API Back-End',
      url: 'https://github.com/gustavo03toledo/tokstokApi',
    },
    preview: 'tokstok-mobile',
    accent: '#38BDF8',
    summary:
      'Solução Full Stack multiplataforma (Android, iOS e Web) composta por app em React Native (Expo) e API REST dedicada para cadastro de funcionários, catálogo de produtos, alertas de estoque crítico e registro rápido de entradas, saídas e ajustes.',
    challenge:
      'Controlar movimentações de estoque no chão de loja exige agilidade no celular, filtros rápidos por tipo de operação e visibilidade imediata de itens com estoque baixo.',
    solution:
      'Estruturei o aplicativo mobile com navegação em stack, tema escuro otimizado para leitura, formulário de movimentação rápida na tela inicial e integração completa via Axios com o back-end REST próprio.',
    highlights: [
      'CRUD completo de funcionários e produtos com validação de campos e feedback via toasts.',
      'Registro de movimentações (ENTRADA, SAÍDA e AJUSTE) com filtros inteligentes por categoria.',
      'Painel automático de produtos com estoque crítico para reposição preventiva.',
      'Arquitetura multiplataforma compatível com Android, iOS e Web via Expo.',
    ],
    architecture: [
      { label: 'App Mobile', value: 'React Native 0.76 + Expo 54' },
      { label: 'Navegação & HTTP', value: 'React Navigation + Axios' },
      { label: 'Back-End', value: 'API REST dedicada (tokstokApi)' },
      { label: 'UI', value: 'Tema dark responsivo multiplataforma' },
    ],
    impact:
      'Demonstrou domínio prático do ecossistema mobile e integração ponta a ponta entre aplicativo nativo e API.',
  },
];

export const projectCategories: ProjectCategory[] = [
  'Todos',
  'Automação & Gestão',
  'Full Stack',
  'Front-End',
  'Mobile',
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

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
      'Substituiu e-mails manuais e planilhas soltas de ~900 documentos de estágio por ano por um portal centralizado na FATEC Cotia.',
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
      'Sistema em uso na FATEC Cotia. Por conter dados acadêmicos (LGPD), o acesso real é restrito — abra a demonstração acima para testar com dados fictícios.',
    repoUrl: 'https://github.com/gustavo03toledo/SGE-FATEC',
    preview: 'sge-fatec',
    accent: '#D4A373',
    summary:
      'Aplicação web criada durante o estágio na FATEC Cotia para acabar com o controle manual de cerca de 900 documentos de estágio por ano. O que antes dependia de dezenas de e-mails, downloads manuais e planilhas paralelas passou a rodar em um fluxo único e organizado, alinhado à Lei nº 11.788/08.',
    challenge:
      'Antes do sistema, toda a rotina de estágios acontecia por troca de e-mails e planilhas separadas para cerca de 900 documentos anuais. A equipe precisava baixar cada PDF manualmente, salvar na pasta certa, conferir prazos um por um e escrever respostas manuais para cada aluno — gerando retrabalho diário e risco constante de perder prazos obrigatórios.',
    solution:
      'Desenvolvi um portal web sem custo de servidor usando o próprio ecossistema Google da faculdade. O aluno envia os documentos e acompanha tudo online; a secretaria analisa, aprova ou pede ajustes em poucos cliques, enquanto o sistema arquiva o PDF automaticamente no Google Drive e dispara o e-mail de retorno ao estudante.',
    highlights: [
      'Portal do Aluno: envio padronizado de termos, aditivos e relatórios com acompanhamento de status sem precisar mandar e-mails cobrando retorno.',
      'Triagem rápida para a secretaria: painel único para aprovar, pedir correção com motivo e filtrar documentos urgentes ou atrasados.',
      'Avisos automáticos por e-mail: cada aprovação, pendência ou lembrete de prazo é disparado automaticamente pelo sistema.',
      'Arquivamento sem trabalho manual: todos os PDFs enviados já são organizados automaticamente nas pastas corretas do Google Drive.',
    ],
    modules: [
      {
        title: 'Portal do Aluno',
        badge: 'Autoatendimento',
        description:
          'O estudante envia seus documentos em PDF, acompanha cada etapa e reenvia correções em um só lugar.',
      },
      {
        title: 'Painel da Secretaria',
        badge: 'Triagem & Prazos',
        description:
          'Centraliza aprovações, devoluções com justificativa e filtros rápidos para evitar perda de prazos da Lei do Estágio.',
      },
      {
        title: 'Avisos Automáticos',
        badge: 'E-mail Integrado',
        description:
          'Elimina respostas repetitivas enviando e-mails automáticos a cada decisão ou vencimento próximo.',
      },
      {
        title: 'Arquivo Organizado',
        badge: 'Google Drive',
        description:
          'Cataloga e guarda automaticamente cada PDF recebido na pasta certa, sem downloads manuais.',
      },
    ],
    architecture: [
      { label: 'Interface', value: 'JavaScript, HTML5 e CSS3' },
      { label: 'Backend', value: 'Google Apps Script' },
      { label: 'Dados & Arquivos', value: 'Google Sheets + Drive API' },
      { label: 'E-mail & Norma', value: 'Gmail API • Lei nº 11.788/08' },
    ],
    impact:
      'Centralizou todo o fluxo de ~900 documentos/ano, eliminou controles paralelos em planilhas avulsas e reduziu drasticamente o tempo operacional da secretaria.',
  },
  {
    slug: 'controle-financeiro-pessoal-familiar',
    index: '02',
    title: 'Controle Financeiro',
    shortTitle: 'Controle Financeiro',
    tagline:
      'Substituiu planilhas lentas no celular por um app ágil para controlar caixa, cartões parcelados e divisão de contas de casal.',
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
      'Sistema ativo de uso pessoal e familiar. Por conter dados financeiros privados (LGPD), o ambiente real é restrito — teste a demonstração acima.',
    repoUrl: 'https://github.com/gustavo03toledo/CONTROLE-FINANCEIRO',
    preview: 'controle-financeiro',
    accent: '#10B981',
    summary:
      'Aplicação web que transforma a planilha financeira da família em um aplicativo rápido e fácil de usar no celular. Permite quitar contas com um toque, acompanhar faturas parceladas de cartão, projetar os próximos meses e dividir despesas de casal com resumo pronto para o WhatsApp.',
    challenge:
      'Acompanhar o orçamento da casa, vários cartões parcelados e o acerto mensal entre duas pessoas direto em planilhas era trabalhoso no celular: células pequenas, fórmulas fáceis de quebrar e espera demorada a cada atualização faziam o controle ficar atrasado ou ser abandonado.',
    solution:
      'Criei um aplicativo em React conectado ao Google Sheets em segundo plano. Tudo o que o usuário clica atualiza na hora na tela (sem esperar o servidor responder), enquanto uma fila segura salva as mudanças na planilha automaticamente — com proteção contra duplicidade se a internet cair.',
    highlights: [
      'Resposta instantânea no celular: ao marcar uma conta como paga ou lançar um gasto, o saldo real, o saldo projetado e a meta de reserva recalculam na hora.',
      'Sincronização à prova de queda de rede: se a conexão oscilar, o sistema guarda a alteração em fila e permite reenviar em 1 clique sem nunca duplicar valores.',
      'Cartões de crédito sem surpresas: compara o total da fatura fechada com as compras parceladas lançadas e alerta na hora se existir diferença sem detalhar.',
      'Acerto de casal em segundos: marca cada despesa como individual ou 50/50 e gera a mensagem pronta para enviar o fechamento no WhatsApp.',
    ],
    modules: [
      {
        title: 'Painel de Caixa',
        badge: 'Tempo Real',
        description:
          'Mostra quanto já saiu, quanto falta pagar, o saldo projetado do mês e se a meta de reserva foi atingida.',
      },
      {
        title: 'Cartões Parcelados',
        badge: 'Limite & Fatura',
        description:
          'Acompanha uso do limite, parcelas futuras e avisa automaticamente quando falta detalhar algum gasto da fatura.',
      },
      {
        title: 'Divisão de Casal',
        badge: 'WhatsApp',
        description:
          'Separa rapidamente o que é individual ou 50/50 e monta o resumo pronto para enviar no WhatsApp.',
      },
      {
        title: 'Visão Anual',
        badge: '12 Meses',
        description:
          'Permite editar uma conta fixa escolhendo aplicar a mudança só neste mês ou replicar para todos os meses futuros.',
      },
      {
        title: 'Cálculo Instantâneo',
        badge: 'Optimistic UI',
        description:
          'Recalcula todos os indicadores direto no navegador para dar fluidez de app nativo sem travar esperando a planilha.',
      },
      {
        title: 'Fila Segura',
        badge: 'Outbox Sync',
        description:
          'Salva alterações em segundo plano com reenvio automático e proteção contra lançamentos duplicados.',
      },
    ],
    architecture: [
      { label: 'Frontend', value: 'React 18 + Vite + Tailwind + Recharts' },
      { label: 'Estado', value: 'Context API + Optimistic UI + Outbox' },
      { label: 'Backend', value: 'Google Apps Script + Sheets' },
      { label: 'Comunicação', value: 'POST text/plain (zero preflight)' },
    ],
    impact:
      'Deixou o controle financeiro familiar tão rápido quanto usar um app de banco, mantendo a liberdade e o histórico organizados no Google Sheets.',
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
      'Sistema ativo em secretaria escolar. Por conter dados pessoais de alunos e famílias (LGPD), o acesso real é restrito — teste o fluxo acima com dados fictícios.',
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
      'Eliminou o retrabalho de diários em papel e planilhas pesadas no celular, permitindo fazer a chamada da turma em segundos.',
    category: 'Automação',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Google Apps Script', 'Google Sheets', 'Mobile-First'],
    year: '2026',
    status: 'Uso Interno',
    featured: false,
    restrictedAccess: true,
    hasInteractiveDemo: true,
    privacyNote:
      'Aplicação ativa para lançamento de frequência escolar. Por exibir listas nominais de alunos (LGPD), o acesso real é restrito — teste a demonstração acima.',
    repoUrl: 'https://github.com/gustavo03toledo/appchamada-jdpanorama',
    preview: 'chamada-escolar',
    accent: '#10B981',
    summary:
      'Sistema feito sob medida para professores registrarem a frequência diária pelo celular em segundos, sem precisar abrir planilhas complexas. As turmas já chegam atualizadas com transferências bloqueadas e cada chamada salva automaticamente na planilha mensal da escola.',
    challenge:
      'Fazer chamada em folhas impressas ou tentar preencher planilhas grandes na tela do celular tomava tempo precioso de aula. Além disso, sem sincronização automática, acontecia de lançar presença para alunos já transferidos e a secretaria ainda precisava redigitar ou consolidar tudo no fim do mês.',
    solution:
      'Desenvolvi uma interface limpa e intuitiva voltada para quem não tem familiaridade com sistemas técnicos. O professor marca toda a sala como presente em 1 clique, ajusta apenas quem faltou ou entregou atestado, e o sistema grava tudo na aba certa da planilha mensal no Google Drive.',
    highlights: [
      'Chamada em segundos no celular: botões grandes (Presente, Falta e Atestado) e atalho para marcar toda a turma presente de uma vez.',
      'Sem erro com alunos transferidos: sincroniza automaticamente as listas da escola e bloqueia quem já saiu da turma.',
      'Dias úteis e atestados organizados: pula fins de semana sozinho, registra dias sem aula (feriados/conselhos) e vincula justificativas de atestados.',
      'Planilha mensal pronta automaticamente: elimina digitação dupla mantendo a grade mensal sempre consolidada para a secretaria.',
    ],
    architecture: [
      { label: 'Frontend', value: 'React + Vite + Tailwind' },
      { label: 'Backend', value: 'Google Apps Script (clasp)' },
      { label: 'Dados', value: 'Google Drive & Sheets' },
      { label: 'Deploy', value: 'Vercel' },
    ],
    impact:
      'Tornou a rotina diária dos professores muito mais leve no celular e eliminou a redigitação de frequências na secretaria.',
  },
  {
    slug: 'sorteador-amigo-secreto',
    index: '05',
    title: 'Amigo Secreto',
    shortTitle: 'Amigo Secreto',
    tagline:
      'Acabou com sorteios em papel e sites cheios de cadastro: sorteia grupos com restrições de casais e envia links sigilosos no WhatsApp.',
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
      'Aplicação gratuita e instantânea para organizar Amigo Secreto sem criar conta, sem anúncios e com sigilo real — nem mesmo quem organiza consegue ver quem tirou quem. Cola a lista direto do WhatsApp, respeita restrições de casais e gera links individuais protegidos contra curiosos.',
    challenge:
      'Organizar amigo secreto em família ou no trabalho costumava dar dor de cabeça: recortar papéis à mão exigia todos no mesmo lugar, sites prontos pediam cadastro de e-mail de todo mundo e, quando casais não podiam se tirar, era comum o sorteio travar ou alguém descobrir os pares.',
    solution:
      'Criei uma ferramenta 100% no navegador (sem banco de dados) onde basta colar a lista de nomes do WhatsApp e definir quem não pode tirar quem. Um algoritmo matemático valida na hora se o sorteio é possível, gera os pares de forma imparcial e codifica cada resultado em um link secreto para enviar no WhatsApp.',
    highlights: [
      'Cola direto do WhatsApp: limpa numerações, traços e emojis da lista de participantes automaticamente.',
      'Restrições sem travar: valida matematicamente se as regras de casais/duplas têm solução antes mesmo de sortear.',
      'Sigilo verdadeiro: nenhum dado vai para servidor e nem o organizador vê o resultado dos outros.',
      'Tela anti-curiosos: ao abrir o link, o nome fica oculto até o participante tocar para revelar (com botão de esconder novamente).',
    ],
    architecture: [
      { label: 'Frontend', value: 'React 19 + TypeScript + Tailwind v4' },
      { label: 'Algoritmos', value: 'Kuhn + Fisher-Yates + MRV' },
      { label: 'Sigilo', value: '100% Client-Side (Base64 + Checksum)' },
      { label: 'Testes', value: 'Vitest' },
    ],
    impact:
      'Resolve em menos de 1 minuto uma organização que antes levava tempo e gerava confusão, funcionando perfeitamente no celular.',
  },
  {
    slug: 'catalogo-dinamico-calcados',
    index: '06',
    title: 'Catálogo de Calçados',
    shortTitle: 'Catálogo Calçados',
    tagline:
      'Substituiu o envio manual de dezenas de fotos no WhatsApp por uma vitrine que atualiza sozinha pelas pastas do Google Drive.',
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
      'Vitrine online criada para dar autonomia total a uma loja de calçados sem exigir painel administrativo caro nem cadastro manual de estoque. A lojista só sobe ou apaga fotos no Google Drive pelo celular e o site atualiza modelos e numerações automaticamente.',
    challenge:
      'Pequenos comerciantes perdem horas enviando fotos avulsas no WhatsApp para cada cliente perguntar preço e tamanho — e acabam desistindo de sites tradicionais porque cadastrar produto por produto em painéis complexos consome tempo que não sobra no balcão.',
    solution:
      'Transformei as próprias pastas do Google Drive no banco de produtos da loja. A vendedora organiza as fotos pelo celular normalmente, uma API leve em Google Apps Script lê essas pastas com cache rápido, e o cliente monta sua sacola escolhendo a numeração para finalizar o pedido direto no WhatsApp.',
    highlights: [
      'Manutenção zero para a lojista: chegou modelo novo ou acabou o estoque? Basta adicionar ou remover a foto na pasta do Google Drive pelo celular.',
      'Atendimento muito mais rápido: o cliente vê categorias e numerações disponíveis sem precisar esperar resposta no chat.',
      'Pedido organizado no WhatsApp: a sacola já envia a mensagem formatada com o modelo, tamanho escolhido e o link da foto.',
      'Custo zero de hospedagem e banco de dados, pensado para a realidade do pequeno varejo.',
    ],
    architecture: [
      { label: 'Frontend', value: 'React + Vite + Tailwind' },
      { label: 'Gestão de Fotos', value: 'Pastas do Google Drive' },
      { label: 'API & Cache', value: 'Google Apps Script + CacheService' },
      { label: 'Pedido', value: 'WhatsApp Deep Link' },
    ],
    impact:
      'Reduziu drasticamente o tempo gasto respondendo perguntas repetitivas no WhatsApp e deu independência total para a lojista atualizar o catálogo em segundos.',
  },
  {
    slug: 'tokstok-mobile-estoque',
    index: '07',
    title: 'TokStok Mobile',
    shortTitle: 'TokStok Mobile',
    tagline:
      'Substituiu anotações manuais de estoque por um app mobile integrado a API própria para registrar entradas, saídas e alertas de falta.',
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
      'Aplicativo multiplataforma (Android, iOS e Web) conectado a uma API REST própria em Node.js para controlar produtos, equipe e movimentações de estoque diretamente pelo celular, destacando automaticamente itens próximos de acabar.',
    challenge:
      'Anotar entradas e saídas de mercadoria em papel ou esperar chegar ao computador para atualizar o estoque gerava defasagem nos números e atrasava a reposição de produtos com baixa quantidade.',
    solution:
      'Construí o aplicativo mobile em React Native (Expo) integrado à API própria, colocando o lançamento rápido de movimentações direto na tela inicial e listando automaticamente os itens em nível crítico.',
    highlights: [
      'Lançamento rápido no chão de loja: registra entrada, saída ou ajuste direto pelo celular no momento em que acontece.',
      'Alerta automático de estoque baixo: destaca produtos críticos para evitar rupturas antes que faltem.',
      'Gestão centralizada de produtos e funcionários com filtros rápidos por tipo de movimentação.',
      'Base única rodando em Android, iOS e Web via Expo.',
    ],
    architecture: [
      { label: 'Mobile', value: 'React Native + Expo' },
      { label: 'Navegação & HTTP', value: 'React Navigation + Axios' },
      { label: 'Back-End', value: 'API REST Node.js' },
      { label: 'Interface', value: 'Dark responsiva multiplataforma' },
    ],
    impact:
      'Trouxe agilidade para o controle de estoque na palma da mão com integração ponta a ponta entre aplicativo e servidor.',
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

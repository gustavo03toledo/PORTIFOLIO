# Portfólio — Gustavo Toledo

Portfólio pessoal reconstruído do zero em **React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion**, criado para apresentar minha formação concluída em **Desenvolvimento de Software Multiplataforma (FATEC Cotia — Julho/2026)** e meus projetos em produção.

## Destaques

- **Identidade Editorial (Escuro & Claro):** Alternância suave entre os temas *Obsidian Editorial* e *Papel Editorial*, harmonizados com a nova foto de perfil.
- **Página Dedicada de Projetos (`/projetos`) e Estudos de Caso (`/projetos/:slug`):** Filtros por categoria, busca em tempo real, alternância entre grade/lista, previews visuais exclusivos e links diretos para produção (Vercel) e GitHub.
- **Formação Concluída em Evidência (`/sobre`):** Destaque para a graduação concluída na FATEC Cotia (6/6 ciclos completos) com timeline interativa por ciclo e matriz de tecnologias.
- **Paleta de Comandos (`Ctrl + K`):** Navegação rápida por teclado entre páginas, projetos, links externos, troca de tema e cópia de e-mail.
- **Micro-interações e Animações:** Spotlight cards reativos ao cursor, botões magnéticos, transições entre rotas, barra de progresso de leitura e terminal interativo na home.

## Como executar localmente

```bash
npm install
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Como adicionar novos projetos

Basta adicionar um novo objeto ao array `projects` em `src/data/projects.ts`. Ele aparecerá automaticamente nos cards da página `/projetos`, na paleta `Ctrl + K` e ganhará uma rota dedicada em `/projetos/<slug>`.

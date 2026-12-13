# Changelog Oficial - Dinalves Silva | João Pedro Advogados

Todas as alterações notáveis deste projeto serão documentadas neste arquivo.

O formato baseia-se em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/), e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

---

## [1.1.0] - 2026-12-13

### Auditoria Técnica, Performance, SEO, Acessibilidade & LGPD

### Adicionado
- **Política de Privacidade (LGPD)**: Criação de `privacidade.html` vinculada ao checkbox do formulário de contato e ao rodapé.
- **SEO & Compartilhamento**: Criação de `favicon.svg`, `og-image.svg`, `robots.txt`, `sitemap.xml`, meta tags Open Graph/Twitter Cards e dados estruturados JSON-LD (`LegalService`).
- **Pipeline de Produção (Fase 2 & 3)**: Adição de `package.json`, `tailwind.config.js`, `src/input.css`, `scripts/build.mjs`, `.gitignore` e workflow `.github/workflows/deploy-pages.yml` para compilar o Tailwind CSS minificado e publicar exclusivamente os artefatos de `dist/` no GitHub Pages.
- **Fonte Única de Dados do Changelog**: Unificação em `changelog/src/data/changelog.json` consumida pelo app React e publicada em `dist/changelog-data.json`.

### Melhorado
- **Performance do Changelog**: Remoção completa de React UMD e `@babel/standalone` (~2.8 MB) de `changelog.html`, substituídos por Vanilla JS leve com proteção contra XSS (`escapeHtml`).
- **Acessibilidade (WCAG 2.1 AA)**: Adição de `<main>`, link de salto para conteúdo, correção da hierarquia de headings, `for` em todos os `<label>`, `aria-expanded`/`aria-controls` no FAQ e menu mobile (com fechamento pela tecla `Escape`).
- **Segurança**: Inclusão de `rel="noopener noreferrer"` em todos os links externos do rodapé, `noopener,noreferrer` no `window.open()` e `.trim()` nos campos do formulário.

### Corrigido
- **Alinhamento Trabalhista Empresarial**: Atualização dos cards dos advogados titulares para refletir atuação exclusiva para empregadores.
- **Subprojeto `changelog/`**: Remoção da classe inexistente `animate-in fade-in-50`, remoção da propriedade morta `bannerImage` e ajuste do link de retorno para `/`.

---

## [1.0.0] - 2026-11-07

### Lançamento e Adequação de Modelo Oficial - Engenharia Web PereiraLabs

Versão definitiva da Landing Page institucional para o escritório **Dinalves Silva | João Pedro - Advogados**, sediado em Três Pontas/MG.

### Atualizado e Customizado
- **Modelo Oficial Adotado**:
  - Implementação fiel ao design aprovado pelo cliente, equilibrando tons de Navy (`#0f172a`, `#1b2a47`, `#090d1a`), Gold/Âmbar nobre (`#dfba73`, `#c5a059`) e background clean em `slate-50`.
  - Tipografia de prestígio forense com *Cinzel*, *Playfair Display* e *Inter*.

- **Contatos Telefônicos e Roteamento de WhatsApp**:
  - **Canal Principal de Atendimento**: Telefone e WhatsApp `(35) 99971-6002` (`https://wa.me/5535999716002`), com acionamento na top bar, botões de ação do Hero, cards de áreas, botão flutuante e formulário.
  - **Segunda Opção de Atendimento**: Linha direta com o **Dr. João Pedro** `+55 35 9875-2270` (`https://wa.me/553598752270`), disponibilizada na barra superior, no card do titular, nas opções mobile e na seção de contato/rodapé.

- **Titulares e Dados de Inscrição Oficial**:
  - **Dr. Dinalves Silva**: OAB/MG 30.961 — Pós-graduado em Direito Processual Civil pela PUC MINAS, mais de 5 décadas de tradição e prática nos tribunais.
  - **Dr. João Pedro da Silva Brisida**: OAB/MG 238.897 — Bacharel em Direito pela FATEPS e pós-graduado em Direito Trabalhista pela UNICESUMAR (grafia padronizada: *Brisida*).

- **Estrutura de Conteúdo e Seções**:
  - Top bar com horário (09:00 às 11:00 | 12:30 às 17:30) e nota 4.9 (30 avaliações no Google Maps).
  - Hero com headline institucional comemorando mais de 5 décadas de tradição jurídica combinadas à precisão contemporânea.
  - 5 cards didáticos de especialidades: Trabalhista Empresarial (exclusivo para empregadores), Cível, Família & Sucessões, Acidentes de Trânsito e Previdenciário/INSS.
  - Método de atendimento em 4 etapas didáticas.
  - FAQ com acordeão em JavaScript interativo.
  - Localização no Centro nobre de Três Pontas/MG com mapa Google Maps embutido.
  - Formulário com geração inteligente de mensagem para WhatsApp.

- **Changelog Interativo Estilo Linear / Product Hunt**:
  - Implementação de componente React com Vite, Tailwind CSS e padrões Shadcn UI em `changelog/` e `changelog.html`.
  - Timeline vertical com nó pulsante na versão de produção (`v1.0.0`).
  - Badges coloridas por categoria: [Novo] verde emerald, [Melhoria] azul e [Correção] vermelho.
  - Filtros no topo com contagem em tempo real e accordion colapsável.
  - Preview visual de imagens e métricas de desempenho.

- **Ética OAB & Assinatura PereiraLabs**:
  - Estrita observância ao **Provimento nº 205/2021 do CFOAB** (publicidade puramente informativa e sem mercantilização).
  - Assinatura oficial: `"Desenvolvido por: PereiraLabs - Divisão de Tecnologia e IA | Louzada & Pereira - Soluções Digitais. v1.0.0"`.

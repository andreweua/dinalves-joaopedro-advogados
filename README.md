# Dinalves Silva | João Pedro - Advogados Associados

Plataforma web institucional e interativa desenvolvida para o escritório **Dinalves Silva | João Pedro - Advogados**, sediado no Centro de Três Pontas/MG.

O projeto une a tradição de mais de 5 décadas de prática forense à precisão jurídica contemporânea, oferecendo uma experiência moderna, acessível e em total conformidade com o Código de Ética da OAB.

---

## 🏛️ Sobre o Escritório e Titulares

- **Dr. Dinalves Silva** — **OAB/MG 30.961**  
  *Advogado Titular Fundador:* Pós-graduado em Direito Processual Civil pela PUC MINAS. Mais de 50 anos de história ininterrupta e notório saber forense em Direito Cível e Trabalhista.

- **Dr. João Pedro da Silva Brisida** — **OAB/MG 238.897**  
  *Advogado Titular Associado:* Bacharel em Direito pela FATEPS, pós-graduado em Direito Trabalhista pela UNICESUMAR. Atuação estratégica e dinâmica em Direito Trabalhista Empresarial (Defesa do Empregador), Cível, Família & Sucessões, Acidentes de Trânsito e Previdenciário (INSS).

### Sede Física & Contatos Oficiais
- **Endereço:** Rua Dr. Joaquim de Brito, 42 - Apto 201 - Centro, Três Pontas - MG, CEP: 37185-122
- **Horário de Atendimento:** Segunda a Sexta, das 09h00 às 11h00 e das 12h30 às 17h30
- **Canal Principal (WhatsApp):** [(35) 99971-6002](https://wa.me/5535999716002)
- **Linha Direta Dr. João Pedro:** [(35) 9875-2270](https://wa.me/553598752270)
- **Avaliação Google Maps:** 4.9 ★★★★★ (30 avaliações)

---

## 📂 Estrutura do Projeto

```text
dinalves-joaopedro-advogados/
│
├── index.html                  # Landing Page institucional responsiva
├── changelog.html              # Changelog Interativo leve (Vanilla JS + Tailwind)
├── privacidade.html            # Política de Privacidade e LGPD
├── favicon.svg                 # Favicon vetorial oficial
├── og-image.svg                # Imagem de preview Open Graph (WhatsApp/Instagram)
├── robots.txt                  # Diretrizes de rastreamento para buscadores
├── sitemap.xml                 # Mapa do site para SEO
├── CNAME                       # Domínio personalizado (www.dinalvesadvogados.com.br)
├── CHANGELOG.md                # Histórico de lançamentos (v1.1.0)
├── README.md                   # Apresentação do projeto e documentação
├── package.json                # Build de produção Tailwind CSS
├── tailwind.config.js          # Configuração de tema Navy & Gold
├── src/input.css               # Entrada Tailwind CSS
├── scripts/build.mjs           # Gerador do diretório limpo dist/
├── .github/workflows/
│   └── deploy-pages.yml        # Pipeline CI/CD para GitHub Pages (apenas dist/)
└── changelog/                  # Versão componentizada React + Vite + TypeScript
    └── src/data/changelog.json # Fonte única de dados das releases
```

---

## 💻 Recursos e Tecnologias

- **Landing Page (`index.html`):**
  - Paleta nobre Navy profundo (`#0f172a`, `#1b2a47`) e Ouro/Âmbar (`#dfba73`, `#c5a059`).
  - Tipografias clássicas *Cinzel*, *Playfair Display* e *Inter*.
  - 5 seções didáticas de especialidades do Direito.
  - Roteamento inteligente de WhatsApp com mensagem formatada automaticamente.
  - Mapa interativo do Google Maps embutido no Centro de Três Pontas.
  - FAQ com acordeão em JavaScript e navegação mobile responsiva.

- **Changelog Interativo (`changelog.html`):**
  - Timeline vertical moderna no estilo Linear / Product Hunt.
  - Filtros interativos para alternar entre *Novidades*, *Melhorias* e *Correções*.
  - Badges coloridas (verde Emerald para novos recursos, azul para melhorias e vermelho para correções).
  - Cards com capturas de tela, legendas técnicas e efeito de colapso/expansão.

- **Conformidade Ética OAB:**
  - Estrita observância ao **Provimento nº 205/2021 do Conselho Federal da OAB** (caráter puramente informativo e sem mercantilização).

---

## 🚀 Como Executar Localmente

### 1. No Navegador (Imediato)
Abra diretamente o arquivo `index.html` ou `changelog.html` em qualquer navegador.

### 2. Com Servidor Local (Opcional)
```bash
# Python
python -m http.server 8000

# Node.js
npx serve .
```
Acesse: `http://localhost:8000`

### 3. Build de Produção (Tailwind CSS Compilado)
```bash
npm install
npm run build
```
O build gera o diretório `dist/` contendo apenas os arquivos de produção com CSS compilado e minificado (`dist/assets/styles.css`), sem expor código-fonte ou scripts de desenvolvimento. No GitHub, ative **Settings > Pages > Source: GitHub Actions** para deploy automático a cada push na `main`.

---

## 🌐 Hospedagem & Domínio Oficial

- **Endereço Oficial:**  
  👉 [https://www.dinalvesadvogados.com.br](https://www.dinalvesadvogados.com.br)
- **Changelog Interativo:**  
  👉 [https://www.dinalvesadvogados.com.br/changelog.html](https://www.dinalvesadvogados.com.br/changelog.html)
- **Instruções de Apontamento DNS:**  
  Consulte o passo a passo em [`CONFIGURACAO_DOMINIO.md`](./CONFIGURACAO_DOMINIO.md).

---

## 🏢 Créditos & Desenvolvimento

**Desenvolvido por:**  
*PereiraLabs - Divisão de Tecnologia e IA* | *Louzada & Pereira - Soluções Digitais*  
Versão Atual: [`v1.1.0`](./changelog.html)

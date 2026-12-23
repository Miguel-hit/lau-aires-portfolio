# Portfólio — Lau Aires

Landing page e portfólio profissional de **Lau Aires** (Videomaker, Storymaker e Fotógrafa), desenvolvida para apresentar trabalhos, equipamentos e facilitar o contato para orçamentos.

> **Site no ar:** [lau-aires-portfolio.pages.dev](https://lau-aires-portfolio.pages.dev)

---

## Sugestão de descrição para o GitHub (About)

> Portfólio profissional de Lau Aires (Videomaker, Storymaker e Fotógrafa). Landing page estática responsiva com modo claro/escuro, carrosséis com swipe e deploy contínuo via Cloudflare Pages.

---

## Funcionalidades

- **Design Responsivo (Mobile-First):** Adaptado para smartphones, tablets e desktops.
- **Modo Claro / Escuro:** Detecta automaticamente a preferência do sistema e permite alternância manual com salvamento no `localStorage`.
- **Hero com Shuffle de Cards:** Galeria interativa de retratos com rotação automática e controle por clique/teclado.
- **Equipamentos & Ferramentas:** Bandejas (acordeão) expansíveis listando dispositivos e aplicativos utilizados.
- **Portfólio Interativo:**
  - Galerias fotográficas com suporte a gesto de arrastar (*swipe*) no celular e setas no desktop.
  - Carrossel vertical **9:16 (center mode)** para Vídeos & Reels do YouTube.
- **Animações e Navegação:** *Scroll reveal*, *scroll spy* no menu, botão voltar ao topo e ilustrações laterais em *stop-motion* para telas largas (`>= 1280px`).
- **SEO & Compartilhamento:** Metatags Open Graph configuradas para prévia com miniatura no WhatsApp e redes sociais.

---

## Tecnologias Utilizadas

- **HTML5** (semântico e acessível)
- **CSS3** (Custom Properties, Grid, Flexbox e Media Queries)
- **JavaScript (ES6+)** (Vanilla JS, `IntersectionObserver` e eventos de toque)
- **Git & GitHub** (controle de versão)
- **Cloudflare Pages** (hospedagem estática e deploy automático)

---

## Estrutura de Arquivos

```text
lau-aires-portfolio/
├── index.html          # Estrutura principal e metatags Open Graph
├── style.css           # Estilos, variáveis de tema (claro/escuro) e responsividade
├── script.js           # Lógica de carrosséis, menu, tema, shuffle e acordeões
└── assets/             # Imagens otimizadas em formato .webp
```

---

## Fluxo de Atualização e Deploy

O repositório está conectado ao **Cloudflare Pages**. Toda vez que uma alteração é enviada para a branch `main`, o site é atualizado automaticamente.

```bash
git add .
git commit -m "Descrição clara da alteração"
git push
```

---

## Contato e Créditos

- **Profissional:** Laura Aires Gonçalves — [@afflaires](https://instagram.com/afflaires)
- **Desenvolvimento:** [@fma.miguel](https://instagram.com/fma.miguel)

© 2026 Laura Aires Gonçalves. Todos os direitos reservados.

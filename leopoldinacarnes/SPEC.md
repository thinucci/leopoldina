# Leopoldina Carnes — Especificação do Site

## Visão Geral
Landing page para a **Leopoldina Carnes**, açougue artesanal brasileiro. O site deve transmitir qualidade, frescor e agilidade no atendimento, com visual marcante e foco em conversão via WhatsApp.

---

## Referências Visuais

| Arquivo   | Referência                                                                                       |
|-----------|--------------------------------------------------------------------------------------------------|
| `ref1.png` | Fundo marrom escuro, tipografia bold em branco e laranja, faixa diagonal laranja atravessando a composição — energia e impacto visual |
| `ref2.png` | UI escura com seção de contato ("Let's Have A Chat"), formulário limpo, brilho/glow laranja-âmbar vindo de baixo centralizando o olhar |

---

## Paleta de Cores

| Papel        | Valor CSS             | Descrição             |
|--------------|-----------------------|-----------------------|
| Background   | `#1a0a00`             | Marrom quase preto    |
| Primary      | `#FF6B00`             | Laranja vibrante      |
| Accent       | `#8B3A00`             | Marrom profundo       |
| Text         | `#FFFFFF`             | Branco                |
| Text muted   | `rgba(255,255,255,.6)` | Branco suave         |
| Glow         | `rgba(255,107,0,.35)` | Brilho laranja difuso |

Todas as cores devem ser definidas como variáveis CSS em `:root`.

---

## Tipografia

- **Fonte principal:** Inter (Google Fonts) ou fallback `system-ui, sans-serif`
- **Headlines:** `font-weight: 900`, letras grandes, podem ter cor laranja em palavras-chave
- **Body:** `font-weight: 400–500`, tamanho mínimo `16px`
- **Hierarquia:**
  - H1: `clamp(2.5rem, 8vw, 5rem)`
  - H2: `clamp(1.8rem, 5vw, 3rem)`
  - H3: `1.25rem`

---

## Estrutura de Arquivos

```
leopoldinacarnes/
├── index.html
├── style.css
├── script.js
├── assets/
│   └── images/      ← fotos dos produtos
├── img/             ← imagens de referência/fundo
│   ├── churrasco.jpg
│   └── churrasco2.png
├── ref1.png
├── ref2.png
└── SPEC.md
```

---

## Seções (ordem na página)

### 1. Hero
**Objetivo:** causar impacto imediato e levar ao pedido.

- Ocupa 100vh
- **Background:** `#1a0a00` com faixa diagonal laranja (inspirada em `ref1.png`) — implementar via CSS `clip-path` ou pseudo-elemento
- **Conteúdo:**
  - Tagline principal em 2 linhas (exemplo):
    > **Carnes de Qualidade,**
    > **Entrega Rápida**
  - Subtítulo: `"Cortes frescos selecionados para a sua mesa"`
  - Botão CTA primário: `"Fazer Pedido"` → abre WhatsApp
  - Botão secundário: `"Ver Produtos"` → smooth scroll para #produtos
- **Imagem:** foto de churrasco posicionada à direita (desktop) ou ao fundo com overlay (mobile)

---

### 2. Diferenciais
**Objetivo:** reforçar credibilidade com 3 pilares.

- Layout: 3 cards em grid (`repeat(auto-fit, minmax(220px, 1fr))`)
- Cada card:
  - Ícone SVG (inline, cor laranja)
  - Título em H3
  - Descrição curta (2 linhas)
- Conteúdo sugerido:

| Ícone          | Título               | Descrição                                      |
|----------------|----------------------|------------------------------------------------|
| ✦ (qualidade)  | Qualidade Garantida  | Cortes selecionados diariamente com rigoroso controle de frescor |
| ✦ (faca)       | Cortes Frescos       | Açougue próprio com carnes resfriadas direto do frigorífico |
| ✦ (moto)       | Entrega Rápida       | Pedido pelo WhatsApp e entrega na sua porta em até 1h |

---

### 3. Produtos
**Objetivo:** apresentar os cortes destaque e gerar desejo.

- Título da seção: `"Nossos Cortes"`
- Grid responsivo: 2 colunas (mobile) → 3–4 colunas (desktop)
- Cada card de produto:
  - Foto (`assets/images/`)
  - Badge opcional: `"Mais Pedido"` | `"Promoção"` | `"Novidade"` (cor laranja)
  - Nome do corte (H3)
  - Descrição breve (1 linha)
  - Preço ou `"Consulte"`
  - Botão: `"Pedir agora"` → WhatsApp com mensagem pré-preenchida

- Cortes sugeridos para exemplo:
  - Picanha | Fraldinha | Costela | Maminha | Alcatra | Contrafilé

---

### 4. Contato / Pedido
**Objetivo:** capturar lead ou direcionar ao WhatsApp.

- Background: `#1a0a00` com **glow laranja difuso** centralizado na base (inspirado em `ref2.png`) — implementar com `radial-gradient` ou `box-shadow`
- Título: `"Faça Seu Pedido"`
- Subtítulo: `"Entre em contato e receba seu pedido em casa"`
- **Formulário:**
  - Nome (text)
  - Telefone (tel)
  - Mensagem (textarea)
  - Botão submit: `"Enviar Mensagem"` (estilo primário laranja)
- **OU** botão WhatsApp destacado:
  - Ícone WhatsApp + `"Pedir pelo WhatsApp"` → `https://wa.me/55XXXXXXXXXXX`
- Layout: duas colunas no desktop (formulário | whatsapp CTA), empilhado no mobile

---

### 5. Footer
- Background: preto (`#0d0500`) ou mais escuro que o restante
- Conteúdo:
  - Logo + tagline
  - Endereço completo
  - Horário de funcionamento (ex: Seg–Sáb 7h–19h, Dom 7h–13h)
  - Links: Instagram, WhatsApp
  - Copyright: `© 2026 Leopoldina Carnes. Todos os direitos reservados.`

---

## Comportamento / Interações

| Elemento              | Comportamento                                             |
|-----------------------|----------------------------------------------------------|
| Scroll                | `scroll-behavior: smooth` no `html`                      |
| CTA WhatsApp          | Abre `https://wa.me/55...` com mensagem pré-definida     |
| Formulário            | Validação HTML5 nativa; submit abre WhatsApp com dados   |
| Navbar (opcional)     | Sticky, muda opacidade ao scrollar                       |
| Cards de produto      | Hover: leve scale + sombra laranja                       |
| Animações             | Fade-in suave ao entrar na viewport (IntersectionObserver) |

---

## Responsividade

| Breakpoint | Comportamento                               |
|------------|---------------------------------------------|
| < 480px    | Stack total, fontes clamp mínimo            |
| 480–768px  | Grid 2 colunas nos produtos                 |
| 768–1024px | Layout intermediário                        |
| > 1024px   | Layout completo com elementos side-by-side  |

---

## Acessibilidade Mínima

- `alt` em todas as imagens
- Contraste mínimo AA (branco sobre `#1a0a00` e `#FF6B00` sobre escuro)
- Focus visible nos botões e links
- `aria-label` no botão WhatsApp

---

## Número WhatsApp
Substituir o placeholder `55XXXXXXXXXXX` pelo número real antes do deploy.
# Print do Gestão Hut no card — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** trocar a ilustração SVG do card do projeto por um print real do Gestão Hut, sem marca Pizza Hut.
**Architecture:** print capturado com Playwright do build local do Gestão Hut, recortado/tarjado e salvo como webp em `public/`; `<img>` substitui `<Dashboard/>` em `.projeto-figura`.
**Tech Stack:** React 18 + Vite 5, Playwright (chromium), Pillow/cwebp para o webp.
**Spec:** `docs/superpowers/specs/2026-12-12-print-gestao-hut-design.md`

## Global Constraints
- Nenhum logo ou texto "Pizza Hut" visível na imagem.
- Sem link/demo do Gestão Hut.
- `alt=""` (o usuário dispensou texto alternativo).
- Não criar pastas de backup dentro do portfólio.

## Review Focus
- Mobile (375px): a imagem não pode estourar a largura do card.
- O boneco continua sentado no card (âncora `data-boneco="sentar"` intacta).
- Peso do webp abaixo de ~150 KB.
- `Dashboard` continua usado no hero (`animado`), não remover a função.

---

### Task 1: Gerar a imagem
- [ ] Servir `/home/jojoca/Pizza hut /dist` localmente e capturar a tela principal a 1440x900.
- [ ] Conferir o print visualmente; recortar a área de indicadores + gráfico e cobrir logo/nome da marca.
- [ ] Salvar `public/gestao-hut-print.webp` (largura ~1200px, qualidade ~80).

### Task 2: Usar no card
- [ ] Em `src/App.jsx`, dentro de `.projeto-figura`, trocar `<Dashboard/>` por `<img src={`${import.meta.env.BASE_URL}gestao-hut-print.webp`} alt="" loading="lazy" className="projeto-print"/>`.
- [ ] Em `src/App.css`, `.projeto-print`: largura 100%, altura auto, borda 1px da paleta, `border-radius` igual ao dos cards, `display:block`.
- [ ] Verificar: `npm test` (26 passam), `npx vite build` sem erro, screenshot do card a 1280px e a 375px.

# Jennifer Spiritual Website

Site de direção espiritual da Jennifer. Os arquivos em `docs/reference/` (index.html e spiritual.pdf) são só referência de conteúdo, não de design. Antes de qualquer trabalho de design, layout ou animação, siga o guia abaixo e busque referências nas fontes listadas nele.

## Código
- Stack: Vite + React + TypeScript (strict) + Tailwind v4 + GSAP (`@gsap/react`) + lucide-react. Testes: Vitest + Testing Library.
- Comandos: `npm run dev`, `npm test`, `npm run lint`, `npm run build`, `npm run preview`.
- Organização por features em `src/features/<feature>/` (`components/`, `lib/`, `__tests__/`, `index.ts`). Código comum em `src/shared/` (`ui`, `motion`, `lib`, `illustrations`).
- Fatos do negócio (telefone, e-mail, Calendly, preços, durações) ficam **só** em `src/config/site.config.ts`; `null` mostra um `[A PREENCHER]` visível. Textos (inglês) ficam **só** em `src/content/en.ts`.
- Toda animação passa por `src/shared/motion` com `gsap.matchMedia()`: com reduced-motion nada se move; parallax, botões magnéticos e a seção fixa (pin) só em telas com mouse ≥ 768 px.
- Nunca inventar preços, números, depoimentos ou prêmios.

@DESIGN.md

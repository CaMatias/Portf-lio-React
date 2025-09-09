# Portfólio • Caique Matias (final)

- Next.js 14 (App Router) + Tailwind + Framer Motion
- Tema cinza/preto, cards 3D
- Conteúdo preenchido
- `suppressHydrationWarning` no `<body>`
- **Sem** `"use client"` em `app/page.tsx` (agora fica em `app/pageClient.tsx`), evitando o erro de `Expected unicode escape` em alguns ambientes Windows quando caracteres ocultos aparecem antes da primeira aspa.

## Rodar
```
npm install
npm run dev
```
Abra http://localhost:3000

## Deploy na Vercel
Importe o repositório na Vercel. Detecção automática de Next.js.

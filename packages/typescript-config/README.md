# @ogaitashtar/typescript-config

Configurações de TypeScript compartilhadas pelo monorepo.

- `base.json` — opções estritas comuns a qualquer pacote.
- `nextjs.json` — estende `base.json` com o necessário para apps Next.js (plugin `next`, `jsx: preserve`, `noEmit`).

Uso em um app:

```json
{
  "extends": "@ogaitashtar/typescript-config/nextjs.json"
}
```

# Ogait Ashtar

Site do guitarrista curitibano Ogait Ashtar. Monorepo gerenciado com
[Turborepo](https://turborepo.dev) e [pnpm workspaces](https://pnpm.io/workspaces),
escrito em TypeScript.

## Estrutura

```
.
├── apps/
│   └── web/                      # site em Next.js 14 (pages router) + Tailwind CSS v4
│       ├── public/               # imagens, favicon e (opcional) video.mp4
│       └── src/
│           ├── components/       # atoms / molecules / organisms / templates
│           ├── hooks/            # useTheme (dark mode via Context)
│           ├── mocks/            # dados estáticos (cards e discografia)
│           ├── pages/            # rotas e API routes
│           ├── styles/           # globals.css (imports) e theme.css (tokens do design system)
│           └── types/            # tipos compartilhados (Album, HomeCard)
├── packages/
│   └── typescript-config/        # tsconfig base compartilhado (@ogaitashtar/typescript-config)
├── package.json                  # scripts da raiz (delegam para o turbo)
├── pnpm-workspace.yaml
└── turbo.json                    # pipeline de tasks (dev, build, lint, check-types, start)
```

## Requisitos

- Node.js >= 18.17
- pnpm 11 (a versão fixada está em `packageManager` no `package.json`)

## Comandos

Todos rodam a partir da raiz do repositório:

```bash
pnpm install          # instala as dependências de todos os workspaces

pnpm dev              # sobe todos os apps em modo dev (turbo)
pnpm dev:web          # sobe apenas o site (http://localhost:3000)

pnpm check-types      # tsc --noEmit em todos os pacotes
pnpm lint             # next lint
pnpm build            # next build (com cache do turbo)
pnpm start            # serve o build de produção
```

Para rodar um script em um único workspace: `pnpm --filter web <script>`.

## Estilo e cores

Todo o design system fica em `apps/web/src/styles/theme.css`, em variáveis CSS
(Tailwind v4, diretiva `@theme`):

- paleta bruta (`navy`, `electric`, `gold`, `danger`), fontes e breakpoints;
- tokens semânticos com valor para modo claro (`:root`) e escuro (`.dark`):
  `background`, `foreground`, `surface`, `surface-2`, `muted`, `border`,
  `primary`, `primary-hover`, `primary-foreground`, `accent`,
  `accent-foreground`, `danger`;
- variants `dark` (por classe no `<html>`), `ss` (<= 1030px) e `sx` (<= 770px).

Nos componentes use sempre os tokens semânticos (`bg-surface`, `text-muted`,
`hover:bg-primary-hover`, `bg-primary/40`...). Para trocar a paleta do site,
edite apenas o `theme.css`. Não existe mais `tailwind.config`.

## Vídeo de fundo

A página `/ogaitashtar` reproduz `/video.mp4`. Coloque o arquivo em
`apps/web/public/video.mp4` (clipe em loop, sem áudio). Enquanto o arquivo não
existir a página renderiza normalmente, apenas sem o vídeo.

## Deploy

O build de produção fica em `apps/web/.next`. Para imagens Docker ou pipelines
de CI, lembre-se de rodar `pnpm install` na raiz e `pnpm --filter web build`
(ou `pnpm build`), e não `npm ci` dentro de `apps/web`.

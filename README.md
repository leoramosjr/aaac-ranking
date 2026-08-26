# AAAC Ranking

Aplicação web da AAAC Raposas para cadastro, perfil e ranking de jogadores de
League of Legends. O frontend usa TanStack Start, React, TypeScript, Tailwind,
shadcn/ui e TanStack Query.

## Getting Started

To run this application:

```bash
yarn install
yarn run dev
```

# Building For Production

To build this application for production:

```bash
yarn run build
```

## Styling

This project uses [Tailwind CSS](https://tailwindcss.com/) for styling.

### Removing Tailwind CSS

If you prefer not to use Tailwind CSS:

1. Remove the demo pages in `src/routes/demo/`
2. Replace the Tailwind import in `src/styles.css` with your own styles
3. Remove `tailwindcss()` from the plugins array in `vite.config.ts`
4. Remove `@tailwindcss/vite` and `tailwindcss` from `package.json`

## Linting & Formatting

This project uses [eslint](https://eslint.org/) and [prettier](https://prettier.io/) for linting and formatting. Eslint is configured using [tanstack/eslint-config](https://tanstack.com/config/latest/docs/eslint). The following scripts are available:

```bash
yarn run lint
yarn run format
yarn run check
```

## Estrutura de módulos

A aplicação segue uma organização por domínio, inspirada no
`lsl-checklist-frontend`:

- `src/core`: integrações globais, utilitários e constantes da aplicação;
- `src/modules`: funcionalidades de negócio, separadas por domínio (`auth`,
  `home`, `profile`, `ranking` e `riot`), com suas páginas, componentes, tipos,
  serviços, constantes e mocks;
- `src/shared`: componentes reutilizáveis, layouts, navegação, componentes
  shadcn/ui e serviços compartilhados;
- `src/routes`: apenas definição das rotas e composição das páginas dos
  módulos.

Ao criar uma nova funcionalidade, mantenha a regra de negócio dentro do módulo
correspondente e mova para `shared` somente o que for realmente reutilizável
por dois ou mais módulos.

## Routing

This project uses [TanStack Router](https://tanstack.com/router) with file-based routing. Routes are managed as files in `src/routes`.

### Adding A Route

To add a new route to your application just add a new file in the `./src/routes` directory.

TanStack will automatically generate the content of the route file for you.

Now that you have two routes you can use a `Link` component to navigate between them.

### Adding Links

To use SPA (Single Page Application) navigation you will need to import the `Link` component from `@tanstack/react-router`.

```tsx
import { Link } from '@tanstack/react-router'
```

Then anywhere in your JSX you can use it like so:

```tsx
<Link to="/about">About</Link>
```

This will create a link that will navigate to the `/about` route.

More information on the `Link` component can be found in the [Link documentation](https://tanstack.com/router/v1/docs/framework/react/api/router/linkComponent).

### Using A Layout

In the File Based Routing setup the layout is located in `src/routes/__root.tsx`. Anything you add to the root route will appear in all the routes. The route content will appear in the JSX where you render `{children}` in the `shellComponent`.

Here is an example layout that includes a header:

```tsx
import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'My App' },
    ],
  }),
  shellComponent: ({ children }) => (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <header>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
          </nav>
        </header>
        {children}
        <Scripts />
      </body>
    </html>
  ),
})
```

More information on layouts can be found in the [Layouts documentation](https://tanstack.com/router/latest/docs/framework/react/guide/routing-concepts#layouts).

## Server Functions

TanStack Start provides server functions that allow you to write server-side code that seamlessly integrates with your client components.

```tsx
import { createServerFn } from '@tanstack/react-start'

const getServerTime = createServerFn({
  method: 'GET',
}).handler(async () => {
  return new Date().toISOString()
})

// Use in a component
function MyComponent() {
  const [time, setTime] = useState('')

  useEffect(() => {
    getServerTime().then(setTime)
  }, [])

  return <div>Server time: {time}</div>
}
```

## Riot API — League of Legends

O perfil usa Riot ID na URL (`/profile/{gameName}/{tagLine}`) e faz a consulta
server-side. Para a conta BR, a integração consulta Account-V1 no host regional
`americas.api.riotgames.com` e Summoner-V4/League-V4 no host de plataforma
`br1.api.riotgames.com`. A chave é enviada no header `X-Riot-Token` somente pelo
servidor.

Para configurar o desenvolvimento local:

1. Copie `.env.example` para `.env.local`.
2. Preencha `RIOT_API_KEY` com uma chave criada no [Riot Developer Portal](https://developer.riotgames.com/).
3. Reinicie `yarn run dev`.

Nunca use `VITE_RIOT_API_KEY`, commite a chave ou a inclua no código. O fallback
demonstrativo só é aplicado à conta mock quando a variável não está configurada.
O campeão mais jogado e seus agregados são calculados usando todas as partidas
Ranked Solo/Duo disponíveis no Match-V5, com paginação. As cinco partidas mais
recentes também são carregadas pelo Match-V5. A lane de cada partida usa
`teamPosition` com fallback para `individualPosition`, e a lane principal é
calculada pela frequência no histórico completo; a persistência histórica e o
ranking interno ainda dependem do backend da atlética.

O contrato completo, o tratamento de erros, os limites da API, o checklist e as
referências oficiais estão em [docs/riot-api.md](docs/riot-api.md).

## API Routes

You can create API routes by using the `server` property in your route definitions:

```tsx
import { createFileRoute } from '@tanstack/react-router'
import { json } from '@tanstack/react-start'

export const Route = createFileRoute('/api/hello')({
  server: {
    handlers: {
      GET: () => json({ message: 'Hello, World!' }),
    },
  },
})
```

## Data Fetching

There are multiple ways to fetch data in your application. You can use TanStack Query to fetch data from a server. But you can also use the `loader` functionality built into TanStack Router to load the data for a route before it's rendered.

For example:

```tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/people')({
  loader: async () => {
    const response = await fetch('https://swapi.dev/api/people')
    return response.json()
  },
  component: PeopleComponent,
})

function PeopleComponent() {
  const data = Route.useLoaderData()
  return (
    <ul>
      {data.results.map((person) => (
        <li key={person.name}>{person.name}</li>
      ))}
    </ul>
  )
}
```

Loaders simplify your data fetching logic dramatically. Check out more information in the [Loader documentation](https://tanstack.com/router/latest/docs/framework/react/guide/data-loading#loader-parameters).

# Learn More

You can learn more about all of the offerings from TanStack in the [TanStack documentation](https://tanstack.com).

For TanStack Start specific documentation, visit [TanStack Start](https://tanstack.com/start).

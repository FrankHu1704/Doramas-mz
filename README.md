# Doramas MZ

Catálogo e organizador de doramas (novelas coreanas, japonesas e asiáticas em geral) em português: sinopses, elenco, trailers, avaliações da comunidade e onde assistir legalmente. **Não hospeda nem transmite episódios** — os dados vêm da API pública do TMDB e o site aponta para os serviços de streaming licenciados (Netflix, Prime Video, Viki, etc.) disponíveis na sua região.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4**
- **Supabase** (Auth + Postgres/RLS) — tabelas prefixadas `dorama_`
- **TMDB API** — catálogo, elenco, trailers, avaliações e onde assistir
- **lucide-react** para ícones
- PWA (manifest + service worker leve, instalável)

## ⚠️ Banco de dados compartilhado

Este projeto usa o mesmo projeto Supabase (`Senga`) de outra aplicação não relacionada (Joana Store), porque a organização já estava no limite de projetos gratuitos. Para evitar qualquer conflito:

- Todas as tabelas deste app têm o prefixo `dorama_` (`dorama_profiles`, `dorama_watchlist`, `dorama_ratings`).
- As tabelas de outras apps (`profiles`, `store_*`, etc.) **não são tocadas** por este código.
- Row Level Security garante que cada usuário só edita seus próprios dados; avaliações são públicas para leitura (como uma resenha), mas só o autor pode editar/apagar a sua.

## Configuração

1. Copie `.env.example` para `.env.local`.
2. Preencha `NEXT_PUBLIC_SUPABASE_ANON_KEY` (já está configurada a URL do projeto compartilhado — peça a chave a quem administra o Supabase, ou veja Project Settings → API no painel).
3. **Crie sua chave gratuita do TMDB** (obrigatória para o catálogo funcionar):
   1. Acesse [themoviedb.org/signup](https://www.themoviedb.org/signup) e crie uma conta gratuita.
   2. Confirme o e-mail e acesse **Configurações da conta → API**.
   3. Solicite uma chave de API do tipo **"Developer"** (uso pessoal/não comercial é aprovado na hora).
   4. Copie a **"Chave de API (v3 auth)"** (uma string tipo `a1b2c3d4...`) e cole em `TMDB_API_KEY` no `.env.local`.
4. Instale as dependências e rode o servidor:
   ```bash
   npm install
   npm run dev
   ```

Sem a chave do TMDB configurada, o site mostra uma tela explicando como configurá-la em vez de quebrar.

## Estrutura

```
src/
  app/
    page.tsx                 # Home: carrosséis em alta / bem avaliados / românticos
    busca/                    # Descobrir com filtros (país, ordenação) e busca por texto
    dorama/[id]/               # Detalhes: sinopse, elenco, trailer, onde assistir, avaliações
    minhas-listas/              # Quero assistir / Assistindo / Assistido (requer login)
    perfil/                      # Nome de exibição e região (para "onde assistir")
    entrar/, cadastro/            # Autenticação por email/senha (Supabase Auth)
    api/
      tmdb/                        # Proxy server-side para a API do TMDB (chave nunca exposta ao navegador)
      watchlist/                    # CRUD da lista pessoal (protegido por sessão + RLS)
      avaliacoes/                    # Avaliações e resenhas (leitura pública, escrita própria)
  components/                        # Navbar, cards, carrossel, formulários, etc.
  lib/
    tmdb.ts                           # Cliente TMDB (server-only, usa TMDB_API_KEY)
    supabase/                          # Clientes browser/server/middleware
```

## Funcionalidades

- **Catálogo em português** (pt-BR) com filtro por país de origem (Coreia, Japão, China, Taiwan, Tailândia) e ordenação.
- **Busca** por título.
- **Página de detalhes**: sinopse, elenco, temporadas/episódios, trailer oficial do YouTube.
- **Onde assistir**: mostra os serviços de streaming licenciados disponíveis por região (BR, PT, AO, MZ, US), via TMDB/JustWatch.
- **Listas pessoais**: Quero assistir, Assistindo, Assistido — sincronizadas na nuvem via Supabase.
- **Avaliações da comunidade**: nota de 1 a 5 estrelas + resenha opcional, pública.
- **PWA instalável** com fallback offline básico.

## Deploy

Pronto para a **Vercel** — configure as variáveis de `.env.example` (incluindo `TMDB_API_KEY`) no painel do projeto e faça deploy.

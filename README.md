# ♻️ Obra Circular

**Do desperdício à oportunidade.**

Plataforma web de economia circular para o reaproveitamento de materiais excedentes da construção civil, desenvolvida para o Hackathon UFMS 2026.2, com Coxim (MS) como município piloto.

**Demonstração:** [obra-circular.vercel.app](https://obra-circular.vercel.app)

> **Versão demonstrativa (MVP):** a plataforma contém exemplos fictícios e registros de teste. Os indicadores e anúncios demonstrativos não representam necessariamente resultados ambientais ou comerciais reais.

## Problema e proposta de solução

Sobras de obras e reformas podem ocupar espaço, gerar custos de armazenamento e descarte e deixar de ser aproveitadas por outras pessoas. Ao mesmo tempo, moradores e profissionais precisam encontrar materiais acessíveis para suas construções.

A Obra Circular conecta quem possui materiais excedentes a quem deseja comprá-los, trocá-los ou recebê-los por doação. A proposta busca incentivar a reutilização, facilitar negociações locais e reduzir o desperdício.

## Funcionalidades

| Módulo | Funcionalidades |
| --- | --- |
| Autenticação | Cadastro por e-mail e senha, confirmação de e-mail, login e logout |
| Catálogo | Pesquisa, filtros, ordenação, paginação e detalhes dos materiais |
| Anúncios | Publicação com fotos, edição, reserva, reativação e exclusão conforme permissões |
| Negociação | Venda, troca e doação; contato pelo WhatsApp após autenticação |
| Favoritos | Adição, remoção e consulta de materiais favoritos |
| Inteligência artificial | Identificação por fotografia com sugestões editáveis de título, categoria e descrição |
| Impacto ambiental | Reutilizações declaradas, peso estimado informado pelo anunciante e evolução mensal |
| Administração | Consulta de indicadores, moderação de anúncios, tratamento de denúncias e histórico de auditoria |

A IA não publica anúncios automaticamente nem certifica a qualidade, resistência ou segurança dos materiais. O usuário deve revisar as sugestões antes de utilizá-las.

## Tecnologias

| Tecnologia | Finalidade |
| --- | --- |
| Next.js (App Router) | Aplicação web e rotas de API |
| React e TypeScript | Interface e desenvolvimento tipado |
| Tailwind CSS | Estilização responsiva |
| Supabase | PostgreSQL, autenticação, armazenamento de fotos e políticas de acesso |
| Google Gemini | Análise de imagens e sugestões para anúncios |
| Git e GitHub | Versionamento do código-fonte |
| Vercel | Hospedagem e deploy |
| ESLint | Análise estática do código |

## Arquitetura

```mermaid
flowchart TD
    U[Usuário] --> W[WebApp Next.js na Vercel]
    W --> A[Supabase Auth]
    W --> D[PostgreSQL: RLS e RPCs]
    W --> S[Supabase Storage]
    W --> R[API de identificação no servidor]
    R --> A
    R --> D
    R --> G[Google Gemini]
    W --> C[WhatsApp: negociação externa]
```

A interface utiliza a chave publicável do Supabase. As permissões são aplicadas no banco de dados por políticas RLS e funções protegidas. A chave privada do Gemini é utilizada exclusivamente na rota de API do servidor.

## Estrutura do projeto

```text
obra-circular/
├── public/
├── src/
│   ├── app/
│   │   ├── admin/page.tsx
│   │   ├── anunciar/page.tsx
│   │   ├── api/identificar/route.ts
│   │   ├── cadastro/page.tsx
│   │   ├── catalogo/page.tsx
│   │   ├── editar/[id]/page.tsx
│   │   ├── identificar/page.tsx
│   │   ├── impacto/page.tsx
│   │   ├── login/page.tsx
│   │   ├── material/[id]/page.tsx
│   │   ├── painel/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── lib/
│       └── supabase.ts
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Executar localmente

### Pré-requisitos

- Node.js em versão compatível com as dependências do projeto e npm.
- Git e acesso autorizado ao repositório privado.
- Projeto Supabase configurado e credenciais do Google Gemini.

```bash
git clone https://github.com/gustavinho20/obra-circular.git
cd obra-circular
npm ci
```

Crie um arquivo `.env.local` na raiz do projeto, utilizando valores do seu próprio ambiente:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=SUA_CHAVE_PUBLICAVEL
GEMINI_API_KEY=SUA_CHAVE_PRIVADA
GEMINI_MODEL=SEU_MODELO_PRINCIPAL
GEMINI_FALLBACK_MODEL=SEU_MODELO_ALTERNATIVO
```

Escolha modelos Gemini disponíveis para sua conta que aceitem imagens e respostas estruturadas. Nunca utilize o prefixo `NEXT_PUBLIC_` na chave privada do Gemini. Não versione o `.env.local` nem publique credenciais.

### Configuração do banco de dados

A aplicação depende de um Supabase previamente configurado com as seguintes tabelas:

- `perfis`, `materiais`, `favoritos`, `reutilizacoes` e `denuncias`;
- `administradores` e `auditoria_admin`;
- `uso_ia` e `uso_ia_global`.

Também são necessários o bucket `materiais-fotos`, as políticas de acesso, os gatilhos de proteção e criação de perfis e as funções RPC utilizadas pela aplicação, incluindo `obter_contato_anunciante`, `confirmar_reutilizacao`, `registrar_uso_ia`, `obter_indicadores_impacto`, `eh_administrador` e as funções administrativas.

Configure a autenticação por e-mail e as URLs de redirecionamento autorizadas. Para desenvolvimento local, utilize `http://localhost:3000`; em produção, utilize o domínio da aplicação.

**Limitação de instalação:** o esquema SQL completo e as migrações ainda não estão versionados neste repositório. Apenas clonar o código e preencher as variáveis não é suficiente para reconstruir o backend do zero. É necessário acesso ao ambiente configurado ou provisionamento equivalente.

### Desenvolvimento e compilação

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

```bash
npx eslint .
npm run build
npm run start
```

Execute o servidor de produção após um build bem-sucedido, encerrando antes o servidor de desenvolvimento caso utilize a mesma porta.

## Segurança e privacidade

- Autenticação obrigatória para publicar, negociar por WhatsApp e utilizar a IA.
- RLS, permissões de colunas e funções RPC para restringir operações no banco.
- Acesso administrativo condicionado à autorização e registro das decisões de moderação.
- Limites configurados de 10 solicitações de IA por usuário e 100 solicitações globais por dia. Esses limites contabilizam solicitações aceitas, não necessariamente chamadas individuais ao fornecedor.
- Validação de tipos e tamanhos de imagens e revisão humana das sugestões da IA.
- Fotos de anúncios em armazenamento público: não incluir documentos, pessoas identificáveis ou informações particulares. Ocultar um anúncio não revoga automaticamente URLs públicas de suas fotos.

A versão atual não constitui uma aplicação certificada ou integralmente auditada. Testes adicionais de permissões diretamente pela API, privacidade, controle de abuso e disponibilidade são necessários antes de uma operação pública em escala.

## Validação do MVP

| Verificação | Resultado informado durante o desenvolvimento |
| --- | --- |
| Integração local | 16/16 testes aprovados |
| ESLint e build | Aprovados nas verificações realizadas |
| Página inicial responsiva | 7/7 verificações visuais aprovadas |
| Testes funcionais online | Funcionamento confirmado pelo responsável pelo projeto |
| Acesso pelo celular | Validação inicial aprovada |
| Segurança pela interface | 7/7 testes aprovados |
| Auditoria detalhada do banco | Validação parcial; requer confirmação dos resultados e testes diretos de acesso |

Esses resultados correspondem aos testes manuais e comandos realizados durante o desenvolvimento. Não representam uma suíte automatizada de testes nem uma certificação de segurança.

## Sustentabilidade

A proposta está alinhada aos Objetivos de Desenvolvimento Sustentável (ODS) 11 — Cidades e Comunidades Sustentáveis, 12 — Consumo e Produção Responsáveis e 13 — Ação Contra a Mudança Global do Clima.

O painel funcional contabiliza reutilizações declaradas e pesos estimados quando informados. Não comprova redução de emissões, economia financeira ou quantidade de árvores preservadas. Exemplos ilustrativos da página inicial não devem ser tratados como métricas reais.

## Próximos passos

- Versionar as migrações SQL e documentar o provisionamento do backend.
- Ampliar os testes automatizados e a auditoria de permissões.
- Aperfeiçoar a responsividade, a acessibilidade e o tratamento de falhas.
- Consolidar termos de uso, política de privacidade e controles de exposição de contatos e fotos.
- Validar a proposta com moradores, profissionais e empresas de Coxim.

## Contexto acadêmico

Projeto **Obra Circular**, desenvolvido no contexto do **Hackathon UFMS 2026.2**, como proposta de inovação e sustentabilidade para Coxim, Mato Grosso do Sul.

**Obra Circular — Do desperdício à oportunidade.**

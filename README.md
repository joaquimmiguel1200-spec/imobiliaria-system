# NovaLar Imobiliária — Plataforma de Venda e Aluguel de Imóveis

## 📋 Sobre o Projeto

O **NovaLar** é uma plataforma web completa para imobiliárias, desenvolvida para gerenciar listagens de imóveis para venda e aluguel. A plataforma oferece uma experiência moderna e responsiva para clientes buscarem imóveis e para funcionários da imobiliária gerenciarem o catálogo.

**URL de produção:** https://lar-smart-list.lovable.app

---

## 🎯 Para que serve?

- **Clientes:** Navegar, buscar e filtrar imóveis por tipo, preço, localização e características. Favoritar imóveis de interesse.
- **Funcionários/Admins:** Gerenciar o catálogo de imóveis (adicionar, editar, remover) via painel administrativo protegido por autenticação.

---

## 🚀 Funcionalidades

### Para Clientes (Público)
- ✅ Página inicial com imóveis em destaque e seções informativas
- ✅ Listagem completa de imóveis com busca avançada e filtros
- ✅ Página de detalhes do imóvel com galeria de fotos, descrição e características
- ✅ Sistema de favoritos (requer login)
- ✅ Formulário de contato com validação rigorosa (Zod)
- ✅ Design 100% responsivo (desktop, tablet e mobile)
- ✅ SEO otimizado com meta tags, Open Graph e HTML semântico

### Para Funcionários (Autenticado)
- ✅ Login seguro com email e senha (autenticação via backend)
- ✅ Painel administrativo com listagem e exclusão de imóveis
- ✅ Controle de acesso baseado em roles (RBAC) — apenas admins acessam o painel
- ✅ Criação automática de perfil ao cadastrar

### 🔒 Segurança (Enterprise-Grade)

| Camada | Proteção | Status |
|--------|----------|--------|
| **Inputs** | Sanitização anti-XSS, strip tags, HTML escaping | ✅ |
| **Autenticação** | Rate limiting (5 login/min, 3 signup/2min), senha forte | ✅ |
| **Banco de Dados** | RLS PERMISSIVE em todas as tabelas com `SECURITY DEFINER` | ✅ |
| **RBAC** | Tabela `user_roles` separada com unique constraint `(user_id, role)` | ✅ |
| **Filtros** | Allowlists para todos os filtros de busca | ✅ |
| **UUIDs** | Validação regex antes de qualquer consulta | ✅ |
| **CSP** | Content-Security-Policy com domínios confiáveis | ✅ |
| **Headers** | X-Frame-Options: DENY, nosniff, Referrer-Policy, Permissions-Policy | ✅ |
| **Erros** | Mensagens genéricas (sem vazamento técnico) | ✅ |
| **GDPR** | Usuários podem deletar seus próprios dados | ✅ |
| **Imagens** | URLs validadas contra domínios confiáveis | ✅ |
| **Dependências** | Dependabot semanal + `npm audit` | ✅ |

---

## 🛠 Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Frontend | React 18, TypeScript, Vite |
| Estilização | Tailwind CSS, shadcn/ui |
| Animações | Framer Motion |
| Roteamento | React Router DOM |
| Estado/Cache | TanStack React Query |
| Validação | Zod + react-hook-form |
| Backend | Lovable Cloud |
| Autenticação | Email/Senha com verificação |
| Banco de Dados | PostgreSQL com RLS |
| Segurança | CSP, Rate limiting, sanitização, UUID validation |

---

## 📂 Estrutura do Projeto

```
src/
├── assets/           # Imagens e recursos estáticos
├── components/       # Componentes reutilizáveis
│   ├── ui/           # Componentes shadcn/ui
│   ├── Header.tsx    # Navegação principal
│   ├── Footer.tsx    # Rodapé
│   ├── HeroSection.tsx
│   ├── PropertyCard.tsx
│   ├── SearchFilters.tsx
│   └── ContactForm.tsx
├── contexts/
│   └── AuthContext.tsx  # Contexto de autenticação com rate limiting
├── hooks/
│   ├── useProperties.ts # CRUD de imóveis com validação
│   └── useFavorites.ts  # Gerenciamento de favoritos com rate limiting
├── lib/
│   ├── security.ts      # Utilitários de segurança centralizados
│   └── utils.ts         # Utilitários gerais
├── integrations/
│   └── supabase/        # Cliente e tipos (auto-gerado)
├── pages/
│   ├── Index.tsx        # Home
│   ├── Properties.tsx   # Listagem de imóveis
│   ├── PropertyDetail.tsx # Detalhes do imóvel
│   ├── Contact.tsx      # Página de contato
│   ├── Auth.tsx         # Login/Cadastro com indicador de senha
│   ├── Admin.tsx        # Painel administrativo
│   ├── Favorites.tsx    # Imóveis favoritos
│   └── NotFound.tsx     # Página 404
└── App.tsx              # Rotas e providers
```

---

## 🗄 Banco de Dados

### Tabelas

| Tabela | Descrição |
|--------|-----------|
| `properties` | Imóveis cadastrados (título, preço, fotos, localização, etc.) |
| `profiles` | Perfis de usuários (nome, avatar, telefone) |
| `user_roles` | Roles de acesso (admin, user) — tabela separada com unique constraint |
| `favorites` | Relação usuário ↔ imóvel favorito |

### Segurança (RLS — PERMISSIVE)

| Tabela | SELECT | INSERT | UPDATE | DELETE |
|--------|--------|--------|--------|--------|
| `properties` | Público | Admin | Admin | Admin |
| `profiles` | Próprio + Admin | Próprio | Próprio + Admin | Próprio (GDPR) |
| `user_roles` | Próprio + Admin | Próprio (role=user) | Admin | Admin |
| `favorites` | Próprio | Próprio | — | Próprio |

---

## 🔐 Segurança

Consulte [SECURITY.md](SECURITY.md) para detalhes completos sobre:
- Medidas de proteção implementadas
- Política de senhas e rate limiting
- Como reportar vulnerabilidades
- Resultados da última auditoria

### Resumo de Proteções
| Vetor de Ataque | Proteção |
|-----------------|----------|
| XSS | Sanitização HTML, escaping de caracteres especiais, CSP |
| Injeção SQL | SDK parametrizado, validação de UUID, allowlists |
| Força Bruta | Rate limiting em autenticação e formulários |
| Escalação de Privilégios | RBAC com tabela separada + unique constraint, `SECURITY DEFINER` |
| CSRF | SameSite cookies, tokens anti-CSRF |
| Clickjacking | X-Frame-Options: DENY, frame-ancestors: 'none' |
| MIME Sniffing | X-Content-Type-Options: nosniff |
| Vazamento de Info | Mensagens de erro genéricas, sem logs sensíveis |
| Recursos não autorizados | Permissions-Policy (camera, mic, payment bloqueados) |

---

## 🔑 Autenticação e Acesso

1. **Cadastro**: Funcionários criam conta com email e senha (política de senha forte)
2. **Verificação**: Email de confirmação é enviado antes do primeiro acesso
3. **Admin**: Um administrador deve atribuir a role `admin` ao usuário via banco de dados
4. **Acesso**: Apenas usuários com role `admin` acessam o painel administrativo

---

## 💻 Como usar

### Navegação Pública
1. Acesse a página inicial para ver imóveis em destaque
2. Clique em "Imóveis" para ver toda a listagem
3. Use os filtros para buscar por tipo, preço, quartos, etc.
4. Clique em um imóvel para ver detalhes completos
5. Use o formulário de contato para agendar visitas

### Área do Funcionário
1. Clique em "Entrar" no menu
2. Faça login com suas credenciais
3. Se for admin, o link "Admin" aparecerá no menu
4. No painel, gerencie os imóveis cadastrados

### Favoritos
1. Faça login na plataforma
2. Clique no ícone de coração em qualquer imóvel
3. Acesse "Favoritos" no menu para ver seus imóveis salvos

---

## 🏗 Desenvolvimento Local

```bash
# Clone o repositório
git clone <YOUR_GIT_URL>

# Navegue até o diretório
cd <YOUR_PROJECT_NAME>

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

---

## 📱 App Nativo (Capacitor)

Para compilar como app nativo Android/iOS:

1. Exporte o projeto para o GitHub
2. Clone localmente e instale dependências
3. Execute `npx cap add android` (ou `ios`)
4. Execute `npx cap sync`
5. Execute `npx cap run android` (requer Android Studio)

---

## 📄 Licença

© 2026 NovaLar Imobiliária. Todos os direitos reservados.
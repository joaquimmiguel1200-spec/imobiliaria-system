# Security Policy — NovaLar Imobiliária

## 🔒 Visão Geral

A segurança é uma prioridade fundamental no NovaLar. Este documento descreve as medidas de segurança implementadas e como reportar vulnerabilidades.

## ✅ Medidas de Segurança Implementadas

### 1. Autenticação e Controle de Acesso
- **Autenticação segura** via email/senha com verificação de e-mail obrigatória
- **RBAC (Role-Based Access Control)** com tabela `user_roles` separada + **unique constraint** `(user_id, role)` (previne escalação de privilégios e duplicação de roles)
- **Função `has_role()` com SECURITY DEFINER** para verificação segura de roles sem recursão RLS
- **Rate limiting** em login (5 tentativas/minuto) e cadastro (3 tentativas/2 minutos)
- **Política de senhas forte**: mínimo 8 caracteres, maiúscula, minúscula, número e caractere especial
- **Mensagens de erro seguras**: erros técnicos são mapeados para mensagens genéricas (sem vazamento de informações)

### 2. Row Level Security (RLS) — PERMISSIVE
Todas as tabelas possuem RLS ativo com políticas **PERMISSIVE** corretamente configuradas:

| Tabela | SELECT | INSERT | UPDATE | DELETE |
|--------|--------|--------|--------|--------|
| `properties` | Público | Admin | Admin | Admin |
| `profiles` | Próprio + Admin | Próprio | Próprio + Admin | Próprio (GDPR) |
| `user_roles` | Próprio + Admin | Próprio (role=user) | Admin | Admin |
| `favorites` | Próprio | Próprio | — | Próprio |

> **Nota**: Políticas anteriormente RESTRICTIVE foram corrigidas para PERMISSIVE. Políticas RESTRICTIVE em PostgreSQL requerem que pelo menos uma PERMISSIVE também passe, causando negação total quando usadas sozinhas.

### 3. Proteção contra Injeção e XSS
- **Sanitização de inputs**: todas as entradas de usuário são sanitizadas (HTML entities escapados, tags removidas)
- **Validação com Zod**: esquemas rigorosos em todos os formulários com regex para nomes, telefones e e-mails
- **Allowlists para filtros**: valores de filtro validados contra listas permitidas (tipo, categoria, quartos)
- **Validação de UUID**: todos os IDs são validados antes de consultas ao banco
- **Content Security Policy (CSP)**: domínios confiáveis para scripts, estilos, imagens e conexões

### 4. Headers de Segurança
- `Content-Security-Policy` — restringe origens de scripts, estilos, imagens e conexões
- `X-Content-Type-Options: nosniff` — previne MIME-type sniffing
- `X-Frame-Options: DENY` — previne clickjacking (frame-ancestors: 'none')
- `Referrer-Policy: strict-origin-when-cross-origin` — controla vazamento de referrer
- `Permissions-Policy` — bloqueia câmera, microfone e pagamentos não autorizados
- `<noscript>` fallback para navegadores sem JavaScript

### 5. Proteção de Dados
- **Sem logs de dados sensíveis**: nenhum dado de usuário é logado no console
- **Sem armazenamento de credenciais em código**: todas as chaves privadas em secrets do backend
- **Sessões seguras**: tokens armazenados com `persistSession` e `autoRefreshToken`
- **Conformidade GDPR**: usuários podem deletar seus próprios perfis

### 6. Rate Limiting
| Ação | Limite | Janela |
|------|--------|--------|
| Login | 5 tentativas | 1 minuto |
| Cadastro | 3 tentativas | 2 minutos |
| Favoritar | 20 ações | 1 minuto |
| Formulário de contato | 3 envios | 5 minutos |

### 7. Validação de Conteúdo
- URLs de imagens validadas contra domínios confiáveis
- Comprimento máximo em todos os campos de entrada
- Caracteres especiais escapados antes da renderização
- Unique constraint em `user_roles(user_id, role)` previne duplicação de roles

## 🛡 Dependências
- Monitoramento automático via **Dependabot** (verificação semanal)
- Auditorias regulares com `npm audit`
- Zero vulnerabilidades críticas ou altas

## 📋 Como Reportar Vulnerabilidades

1. **NÃO** crie uma issue pública no GitHub
2. Envie um e-mail para: **seguranca@novalar.com.br**
3. Inclua:
   - Descrição detalhada da vulnerabilidade
   - Passos para reproduzir
   - Impacto potencial
   - Sugestão de correção (se houver)

### Tempo de Resposta
- **Confirmação**: até 48 horas
- **Avaliação inicial**: até 5 dias úteis
- **Correção de vulnerabilidades críticas**: até 7 dias úteis

## 🔄 Versões Suportadas

| Versão | Suportada |
|--------|-----------|
| Atual (produção) | ✅ |
| Versões anteriores | ❌ |

## 📅 Última Auditoria

- **Data**: Março 2026
- **Resultado**: Zero vulnerabilidades encontradas
- **Correções aplicadas**: Conversão de políticas RESTRICTIVE → PERMISSIVE, unique constraint em user_roles, CSP header, Permissions-Policy
- **Ferramentas**: Security scan automatizado, npm audit, linter de banco de dados, análise de código
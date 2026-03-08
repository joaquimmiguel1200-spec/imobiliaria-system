# Security Policy — NovaLar Imobiliária

## 🔒 Visão Geral

A segurança é uma prioridade fundamental no NovaLar. Este documento descreve as medidas de segurança implementadas e como reportar vulnerabilidades.

## ✅ Medidas de Segurança Implementadas

### 1. Autenticação e Controle de Acesso
- **Autenticação segura** via email/senha com verificação de e-mail obrigatória
- **RBAC (Role-Based Access Control)** com tabela `user_roles` separada (previne escalação de privilégios)
- **Função `has_role()` com SECURITY DEFINER** para verificação segura de roles sem recursão RLS
- **Rate limiting** em login (5 tentativas/minuto) e cadastro (3 tentativas/2 minutos)
- **Política de senhas forte**: mínimo 8 caracteres, maiúscula, minúscula, número e caractere especial
- **Mensagens de erro seguras**: erros técnicos são mapeados para mensagens genéricas (sem vazamento de informações)

### 2. Row Level Security (RLS)
Todas as tabelas possuem RLS ativo com políticas restritivas:

| Tabela | Leitura | Escrita | Exclusão |
|--------|---------|---------|----------|
| `properties` | Pública | Apenas admins | Apenas admins |
| `profiles` | Próprio usuário + admins | Próprio usuário + admins | Próprio usuário (GDPR) |
| `user_roles` | Próprio usuário | Próprio (role padrão) + admins | Apenas admins |
| `favorites` | Próprio usuário | Próprio usuário | Próprio usuário |

### 3. Proteção contra Injeção e XSS
- **Sanitização de inputs**: todas as entradas de usuário são sanitizadas (HTML entities escapados, tags removidas)
- **Validação com Zod**: esquemas rigorosos em todos os formulários com regex para nomes, telefones e e-mails
- **Allowlists para filtros**: valores de filtro validados contra listas permitidas (tipo, categoria, quartos)
- **Validação de UUID**: todos os IDs são validados antes de consultas ao banco

### 4. Proteção de Headers e Navegador
- `X-Content-Type-Options: nosniff` — previne MIME-type sniffing
- `X-Frame-Options: SAMEORIGIN` — previne clickjacking
- `Referrer-Policy: strict-origin-when-cross-origin` — controla vazamento de referrer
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
- **Ferramentas**: Security scan automatizado, npm audit, Supabase linter, análise de código

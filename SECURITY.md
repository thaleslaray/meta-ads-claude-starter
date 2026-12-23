# Segurança

## Como avisar de uma falha

**Não abra issue pública.** Use o botão **Report a vulnerability**, na aba [Security](https://github.com/thaleslaray/meta-ads-claude-starter/security) deste repositório. A mensagem chega só para o mantenedor.

Diga o que acontece, como reproduzir e qual versão você usa. **Nunca mande senha, token ou dado de outra pessoa.**

## O que conta como falha

- Acessar uma rota do painel sem a senha `DASHBOARD_SECRET`.
- Token ou App Secret aparecendo em log, arquivo versionado ou resposta.
- Ferramenta de escrita disponível sem `META_ADS_WRITE_MODE=true`.

## O que não conta

- Bloqueio de conta pela Meta: é um risco descrito no README.
- Quem tem a sua senha do painel ou o seu token conseguir usar o painel.

## Versões cobertas

Só a [versão mais recente](https://github.com/thaleslaray/meta-ads-claude-starter/releases/latest).

## Boas práticas para quem usa

- Cada pessoa usa o **próprio app** na Meta.
- Antes de rodar `claude` na pasta, leia `.mcp.json`, `CLAUDE.md` e `.claude/skills/`, principalmente depois de um `git pull` com mudança de terceiros.
- Não cole o token em chat, issue ou print. Se vazar, revogue em business.facebook.com (System Users).
- Use Claude Code 2.0.65 ou mais novo.

A auditoria de 28/04/2026 está em [docs/auditoria-adversarial-2026-04-28.md](docs/auditoria-adversarial-2026-04-28.md).

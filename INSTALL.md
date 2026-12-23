# Guia de instalação para o agente

Este arquivo é para o **agente de código** (Claude Code ou a aba Code do Claude Desktop) instalar o Meta Ads + Claude Code Starter no computador da pessoa. Se você é uma pessoa, a [instalação manual do README](https://github.com/thaleslaray/meta-ads-claude-starter/blob/main/README.md#instalação-manual) é mais simples.

Ligar um agente de IA a uma conta de anúncios pode levar a Meta a bloquear a conta.

## Regras (valem do começo ao fim)

1. **Antes do primeiro comando**, mande à pessoa esta mensagem e espere ela dizer que pode:
   > Vou baixar o projeto em `~/meta-ads-claude-starter`. Ligar uma IA à conta de anúncios tem risco de bloqueio pela Meta. Posso começar?
2. **Pare e pergunte** quando um comando pedir senha, `sudo` ou login, quando a pasta já existir ou quando um comando falhar.
3. **Nunca peça o token nem o App Secret no chat** e não leia o arquivo `.env`.
4. Não use `sudo`.
5. Fale em português do Brasil, em frases curtas e sem jargão.

## O que este guia escreve

| Caminho | O que é |
|---|---|
| `~/meta-ads-claude-starter` | o projeto |
| `~/meta-ads-claude-starter/.env` | as chaves, criado pela própria pessoa |

## Passo 1: conferir o que já existe

```bash
git --version && uv --version && claude --version
```

Se faltar o `uv`, mostre https://docs.astral.sh/uv/getting-started/installation/ e espere a pessoa instalar.

## Passo 2: baixar a última versão publicada

```bash
git clone https://github.com/thaleslaray/meta-ads-claude-starter ~/meta-ads-claude-starter &&
cd ~/meta-ads-claude-starter &&
git checkout "$(git tag --list 'v*' --sort=-version:refname | head -1)"
```

## Passo 3: dizer à pessoa o que fazer agora

> No seu próprio terminal (não aqui no chat), rode:
>
> ```bash
> cd ~/meta-ads-claude-starter
> ./scripts/setup.sh
> export $(grep -E '^META_(ACCESS_TOKEN|APP_SECRET)=' .env | xargs)
> claude
> ```
>
> Se ainda não tem o token, o passo a passo está em `docs/01-setup.md`.

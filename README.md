<div align="center">

# Meta Ads + Claude Code Starter

**Converse com o Claude sobre suas campanhas do Facebook e Instagram e siga um roteiro para pedir mais quota à Meta.**

[![Versão](https://img.shields.io/badge/vers%C3%A3o-1.1.0-blue)](CHANGELOG.md)
[![Python](https://img.shields.io/badge/python-%E2%89%A53.10-3776ab)](mcp-server/pyproject.toml)
[![MCP](https://img.shields.io/badge/protocolo-MCP-d97757)](.mcp.json)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-green)](LICENSE)

<img src="docs/fluxo.svg" alt="Você pede em português, o Claude Code chama o servidor MCP, que fala com a Marketing API da Meta; o painel demo, protegido por senha, serve para o App Review" width="760">

</div>

<details>
<summary>Sumário</summary>

- [Por que usar](#por-que-usar)
- [Aviso de risco](#aviso-de-risco)
- [Instalar com um prompt](#instalar-com-um-prompt)
- [Uso](#uso)
- [Modos](#modos)
- [Como é testado](#como-é-testado)
- [Instalação manual](#instalação-manual)
- [Estrutura do repositório](#estrutura-do-repositório)
- [Limites conhecidos](#limites-conhecidos)
- [Contribuindo](#contribuindo)

</details>

## Por que usar

Em vez de clicar no Gerenciador de Anúncios, você pergunta ao Claude "quanto gastei essa semana?" ou pede "pausa essa campanha". Quando a quota inicial da Meta ficar pequena, o repositório traz o material que usei para pedir o Standard Access no App Review.

- **Cuidado com a sua conta:** começa só lendo, assina as chamadas com o segredo do app e segura o ritmo perto do limite.
- **App Review com roteiro:** painel de demonstração, modelos de texto e uma skill que guia o passo a passo.
- **Para quem nunca mexeu:** o [guia completo](docs/guia-completo.md) explica do zero, inclusive quando você nem precisa deste repositório (se for só ler dados).

## Aviso de risco

> [!WARNING]
> Ligar um agente de IA a uma conta de anúncios pode levar ao bloqueio permanente da conta pela Meta. As proteções daqui reduzem o risco, mas não o eliminam. O projeto está em **beta, testado por uma pessoa (eu)**. Comece com uma conta de teste, sem verba. Leia a [pesquisa sobre banimentos](docs/pesquisa-ban-risco.md).

## Instalar com um prompt

Abra o **Claude Code** (ou o Claude Desktop na aba **Code**), cole o texto abaixo e envie:

```text
Instale o Meta Ads + Claude Code Starter seguindo o guia
https://raw.githubusercontent.com/thaleslaray/meta-ads-claude-starter/main/INSTALL.md
Leia o guia inteiro antes de rodar qualquer comando e me diga o que vai fazer.
```

> [!NOTE]
> Precisa de git, [uv](https://docs.astral.sh/uv/), Claude Code 2.0.65 ou mais novo e um app seu na Meta com um token de System User. Não compartilhe o app com outras pessoas. Prefere fazer à mão? Veja [Instalação manual](#instalação-manual).

## Uso

```text
Lista minhas campanhas ativas.
```

```text
Quanto gastei em Meta Ads essa semana?
```

```text
Vou submeter o App Review. Me guia pelo passo a passo.
```

Para **mudar** algo (pausar, alterar orçamento), exporte antes `META_ADS_WRITE_MODE=true` no terminal e peça que o Claude mostre o que vai fazer antes de confirmar.

## Modos

| | Só leitura (padrão) | Com escrita | Painel demo |
|---|---|---|---|
| Roda onde | seu computador | seu computador | Vercel |
| Melhor para | perguntas e relatórios | pausar e ajustar campanhas | gravar o vídeo do App Review |
| Precisa de | token e App Secret | idem, mais `META_ADS_WRITE_MODE=true` | idem, mais contas e `DASHBOARD_SECRET` |

O painel é descartável: depois da aprovação, desligue. Veja [como publicar](docs/02-deploy.md).

## Como é testado

| Teste | O que prova |
|---|---|
| [`dashboard/tests/test_auth.py`](dashboard/tests/test_auth.py) | toda rota do painel recusa quem não tem a senha e recusa tudo se a senha não estiver configurada |
| [`audit.yml`](.github/workflows/audit.yml) (`pip-audit`) | falhas conhecidas nas dependências do servidor MCP, toda semana |

## Instalação manual

1. Baixe e configure. O `setup.sh` pergunta o token e o App Secret sem mostrar na tela e grava o `.env`:

   ```bash
   git clone https://github.com/thaleslaray/meta-ads-claude-starter
   cd meta-ads-claude-starter
   ./scripts/setup.sh
   ```

2. Entregue as duas chaves ao terminal:

   ```bash
   export $(grep -E '^META_(ACCESS_TOKEN|APP_SECRET)=' .env | xargs)
   ```

3. Abra o Claude na pasta: `claude`.

Como gerar o token: [setup](docs/01-setup.md).

## Estrutura do repositório

```text
mcp-server/       servidor MCP em Python (ferramentas da Marketing API)
.claude/skills/   skills de conformidade, aquecimento e App Review
dashboard/        painel demo para o App Review (Next.js + FastAPI)
docs/             guia completo, setup, publicação, App Review e operação
examples/         modelos de texto para o App Review
scripts/          setup, relatório de saúde e verificação de quota
.mcp.json         liga o Claude Code ao servidor MCP
INSTALL.md        guia que o agente segue no "Instalar com um prompt"
```

## Limites conhecidos

- O servidor MCP não tem testes automáticos.
- As regras de horário comercial e de confirmação humana são instruções de skill: o servidor MCP não as impõe.
- O painel usa uma senha única para todos, sem bloqueio por tentativas. Use uma senha longa e aleatória.
- O painel leva uma cópia própria de parte do servidor MCP e guarda contador e registro só na memória ou em `/tmp`.
- Há avisos de segurança em dependências que só saem trocando de versão maior (`next` e `cryptography`).
- Testado só por mim; Windows e outras configurações podem falhar.

## Contribuindo

Veja [CONTRIBUTING.md](CONTRIBUTING.md). Mudanças estão em [CHANGELOG.md](CHANGELOG.md). Para avisar de uma falha de segurança, veja [SECURITY.md](SECURITY.md).

## Licença

[MIT](LICENSE), Thales Laray.

# Awesome B2A & MCP Tools Brasil (2026–2027)

[![B2A Ready](https://img.shields.io/badge/B2A%20Score-100%2F100%20A%2B-00e599)](https://b2a.uaidigital.com/b2a-diagnostico)
[![MCP](https://img.shields.io/badge/MCP-Streamable%20HTTP-blue)](https://b2a.uaidigital.com/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Guia curado e referência técnica de **B2A (Business-to-Agent)**, servidores **MCP (Model Context Protocol)**, **A2A Agent Cards** (`/.well-known/agent.json`) e **`/llms.txt`** voltados para o ecossistema brasileiro de IA (Claude Desktop, Claude Code, Cursor, Windsurf, ChatGPT e n8n).

---

## O que é B2A (Business-to-Agent)?

**B2A (Business-to-Agent)** é o modelo em que empresas expõem seus dados, serviços e transações diretamente para agentes autônomos de IA por meio de protocolos abertos:
- **`/llms.txt` e `/llms-full.txt`** — documentação limpa em Markdown para ingestão direta por LLMs;
- **`/.well-known/agent.json`** — Agent Card (A2A) descrevendo capacidades, autenticação e preços;
- **`/.well-known/mcp.json` + MCP Streamable HTTP** — ferramentas prontas para execução direta via `tools/list` e `tools/call`;
- **HTTP `402 Payment Required` + Billing por crédito** — consumo pay-per-call transparente sem contratos longos.

> **Teste grátis se o seu site está pronto para B2A (Score 0–100):**
> 👉 [https://b2a.uaidigital.com/b2a-diagnostico](https://b2a.uaidigital.com/b2a-diagnostico)

---

## Destaque Brasil: Uai B2A Hub (Servidor MCP Streamable HTTP)

O [**Uai B2A Hub**](https://b2a.uaidigital.com) disponibiliza **6 ferramentas brasileiras reais** em um único endpoint MCP (`https://b2a.uaidigital.com/mcp`) com **25 créditos gratuitos** (sem cartão) e recarga pré-paga via Stripe:

| Ferramenta MCP / REST | Créditos | O que faz | Documentação |
| :--- | :---: | :--- | :--- |
| `b2a_readiness_audit` | 1 | Calcula o Score B2A (0–100): `llms.txt`, `agent.json`, `mcp.json`, JSON-LD e bots de IA | [Diagnóstico B2A](https://b2a.uaidigital.com/b2a-diagnostico) |
| `seo_geo_audit` | 3 | Auditoria SEO técnico, E-E-A-T/GEO e espionagem de backlinks contra concorrentes | [SEO & GEO MCP](https://b2a.uaidigital.com/b2a-seo-geo-mcp) |
| `pncp_licitacoes_search` | 2 | Busca editais públicos abertos no PNCP por palavra-chave, UF e cidade | [Licitações PNCP MCP](https://b2a.uaidigital.com/b2a-licitacoes-pncp-mcp) |
| `company_cnpj_enrich` | 2 | Enriquecimento cadastral oficial de empresas (CNPJ, CNAE, capital social, QSA) | [CNPJ & Empresas MCP](https://b2a.uaidigital.com/b2a-dados-empresas-cnpj-mcp) |
| `web_to_markdown` | 1 | Converte páginas web públicas em Markdown limpo para contexto de LLM | [Uai B2A Hub](https://b2a.uaidigital.com/) |
| `b2a_generate_kit` | 2 | Gera `/llms.txt`, `/.well-known/agent.json` e `/.well-known/mcp.json` prontos | [Implementação B2A](https://b2a.uaidigital.com/implementacao-b2a) |

---

## Instalação Rápida (Claude Desktop, Claude Code, Cursor, Windsurf)

1. Gere sua API Key gratuita com **25 créditos** em [https://b2a.uaidigital.com/#chave-gratis](https://b2a.uaidigital.com/#chave-gratis) (ou via `POST https://b2a.uaidigital.com/v1/keys/issue`).
2. Adicione ao seu arquivo `.mcp.json` ou `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "uai-b2a": {
      "type": "http",
      "url": "https://b2a.uaidigital.com/mcp",
      "headers": {
        "X-API-Key": "uaib2a_SUA_CHAVE_AQUI"
      }
    }
  }
}
```

3. Peça ao seu agente:
   - *"Use `b2a_readiness_audit` no domínio minhaempresa.com.br e liste o que falta para tirar 100/100."*
   - *"Use `pncp_licitacoes_search` para buscar licitações de software em MG."*
   - *"Use `company_cnpj_enrich` no CNPJ 00000000000191."*

---

## Precisa deixar sua empresa pronta para B2A em 48h?

Conheça a [**Implementação B2A Done-For-You da Uai Digital**](https://b2a.uaidigital.com/implementacao-b2a) — entrega completa de `/llms.txt`, `/.well-known/agent.json`, `mcp.json`, Schema JSON-LD e liberação de bots de IA em 48 horas.

---

## Endpoints de Descoberta do Uai B2A Hub

- Apresentação Pública B2A Brasil (Gamma Deck): https://gamma.app/docs/B2A-Business-to-Agent-A-Nova-Fronteira-da-Internet-079hixlf4wknlpp
- Apresentação Ponte B2A para ERPs sem API (Gamma Deck): https://gamma.app/docs/O-Maior-Gargalo-das-Empresas-Brasileiras-com-IA-cy6t5spovwcblmd
- Ponte B2A (API & MCP para ERPs/PDVs sem API): https://b2a.uaidigital.com/ponte-api-sistemas
- Combo Agente de Vendas (Empresas Locais + Extrator PDF MCP): https://b2a.uaidigital.com/b2a-prospeccao-empresas-pdf-mcp
- LLMs.txt: https://b2a.uaidigital.com/llms.txt
- LLMs-Full: https://b2a.uaidigital.com/llms-full.txt
- Agent Card (A2A): https://b2a.uaidigital.com/.well-known/agent.json
- MCP Card: https://b2a.uaidigital.com/.well-known/mcp.json
- OpenAPI 3.1: https://b2a.uaidigital.com/openapi.json

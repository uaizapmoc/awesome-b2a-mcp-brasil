# Instruções de Instalação para Agentes de IA (llms-install.md)

Este repositório documenta o servidor **Uai B2A Hub MCP** (Streamable HTTP) hospedado em `https://b2a.uaidigital.com/mcp`.

## Passo 1 — Emitir API Key gratuita (25 créditos)
```bash
curl -X POST https://b2a.uaidigital.com/v1/keys/issue \
  -H "Content-Type: application/json" \
  -d '{"email":"dev@suaempresa.com","agent_name":"ClaudeCode"}'
```

## Passo 2 — Configurar cliente MCP
Adicione ao `.mcp.json` ou `claude_desktop_config.json`:
```json
{
  "mcpServers": {
    "uai-b2a": {
      "type": "http",
      "url": "https://b2a.uaidigital.com/mcp",
      "headers": {
        "X-API-Key": "uaib2a_SUA_CHAVE"
      }
    }
  }
}
```

## Passo 3 — Verificar conexão
```bash
curl -X POST https://b2a.uaidigital.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

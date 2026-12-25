FROM node:22-alpine

WORKDIR /app
COPY bridge.mjs /app/bridge.mjs

ENV UAI_B2A_MCP_URL="https://b2a.uaidigital.com/mcp"

ENTRYPOINT ["node", "/app/bridge.mjs"]

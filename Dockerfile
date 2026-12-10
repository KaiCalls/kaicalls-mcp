# Runs the stdio bridge to the hosted KaiCalls MCP server.
# initialize and tools/list work without credentials; set KAICALLS_API_KEY to call tools.
FROM node:22-alpine
WORKDIR /app
# The Docker image (directory builds) serves the focused calling endpoint.
ENV KAICALLS_MCP_URL=https://www.kaicalls.com/api/mcp/calls
COPY stdio-proxy.mjs mcp.json ./
ENTRYPOINT ["node", "stdio-proxy.mjs"]

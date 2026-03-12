# Make.com MCP Server & API Research

## Official Make.com MCP Server
- **Cloud-hosted** (recommended): Streamable HTTP/SSE, no local install
- URL format: `https://<MAKE_ZONE>/mcp/api/v1/u/<MCP_TOKEN>/sse`
- Docs: https://developers.make.com/mcp-server/make-cloud-mcp-server
- **Legacy local version**: npm package at github.com/integromat/make-mcp-server

## Capabilities (paid plans)

### Scenario Management
- `list_scenarios`, `get_scenario`, `create_scenario`, `clone_scenario`
- `update_scenario`, `delete_scenario`
- `activate_scenario`, `deactivate_scenario`

### Blueprint Management
- `get_blueprint`, `update_blueprint`
- Blueprints are JSON with `name`, `flow` array of modules (each with `id`, `module`, `version`, `mapper`, `metadata/designer` coordinates)

### Scenario Execution
- `run_scenario_{id}` - execute on-demand scenarios with input params, get JSON output

## Limitations
- **Connections cannot be created via MCP** - must be pre-created in Make UI
- No module discovery/documentation through official MCP
- Blueprint format is complex - need exact module identifiers, valid mapper configs, connection IDs
- Only on-demand scenarios can be triggered as tools
- Management tools require paid plan
- No "high-level" scenario builder - raw blueprint JSON only

## Unofficial Alternative: danishashko/make-mcp
- GitHub: github.com/danishashko/make-mcp
- 200+ module documentation with full-text search across 40+ apps
- Blueprint validation before deployment
- Auto-healing of LLM-generated blueprints (injects missing metadata, designer coords, strips unsupported props)
- Direct deployment to Make.com
- Router support
- **Much better for AI-generated scenario creation**

## Make.com REST API
- Base: `https://<zone>.make.com/api/v2/`
- Auth: `Authorization: Token <your-token>`
- Can create connections (unlike MCP)
- Full CRUD on scenarios, blueprints, connections, data stores, webhooks, templates

## Blueprint Structure Example
```json
{
  "name": "My Scenario",
  "flow": [
    {
      "id": 1,
      "module": "json:ParseJSON",
      "version": 1,
      "mapper": { ... },
      "metadata": {
        "designer": { "x": 0, "y": 0 }
      }
    }
  ]
}
```

## Demo Strategy Options
1. **Full e2e (dramatic, risky):** Community MCP + pre-created connections, deploy live
2. **Blueprint generation (safer):** Output importable blueprint JSON
3. **Hybrid (best for audience tool):** Default = downloadable blueprint; with Make creds = auto-deploy

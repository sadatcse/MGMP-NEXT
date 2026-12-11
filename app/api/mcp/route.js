import { agentTools, findAgentTool } from '../../../src/lib/agent-tools';
import { siteConfig } from '../../../src/lib/site-config';

// Minimal, stateless MCP server (Streamable HTTP transport, JSON responses only).
// Exposes read-only tools about memberships, services, branches and contact details.
// Discoverable via /.well-known/mcp/server-card.json.

const SERVER_INFO = { name: 'multigym-premium', title: 'Multigym Premium', version: '1.0.0' };
const SUPPORTED_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26'];

const rpcResult = (id, result) => ({ jsonrpc: '2.0', id, result });
const rpcError = (id, code, message) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });

function handleMessage(msg) {
  if (!msg || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return rpcError(msg?.id, -32600, 'Invalid Request');
  }

  const isNotification = msg.id === undefined || msg.id === null;
  if (isNotification) return null; // e.g. notifications/initialized – nothing to send back

  const { id, method, params = {} } = msg;

  switch (method) {
    case 'initialize': {
      const requested = params.protocolVersion;
      return rpcResult(id, {
        protocolVersion: SUPPORTED_VERSIONS.includes(requested) ? requested : SUPPORTED_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: `Read-only information about ${siteConfig.name}, a fitness club in Dhaka, Bangladesh. Prices are in BDT. To join, send people to the signup_url returned by list_membership_plans.`,
      });
    }

    case 'ping':
      return rpcResult(id, {});

    case 'tools/list':
      return rpcResult(id, {
        tools: agentTools.map(({ name, title, description, inputSchema }) => ({
          name,
          title,
          description,
          inputSchema,
          annotations: { readOnlyHint: true, openWorldHint: false },
        })),
      });

    case 'tools/call': {
      const tool = findAgentTool(params.name);
      if (!tool) return rpcError(id, -32602, `Unknown tool: ${params.name}`);
      try {
        return rpcResult(id, { content: [{ type: 'text', text: tool.run(params.arguments || {}) }], isError: false });
      } catch (err) {
        return rpcResult(id, { content: [{ type: 'text', text: `Tool failed: ${err.message}` }], isError: true });
      }
    }

    default:
      return rpcError(id, -32601, `Method not found: ${method}`);
  }
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json(rpcError(null, -32700, 'Parse error'), { status: 400 });
  }

  if (Array.isArray(body)) {
    const responses = body.map(handleMessage).filter(Boolean);
    return responses.length ? Response.json(responses) : new Response(null, { status: 202 });
  }

  const response = handleMessage(body);
  return response ? Response.json(response) : new Response(null, { status: 202 });
}

// Stateless server: no server-initiated SSE stream and no sessions to delete.
export function GET() {
  return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
}

export function DELETE() {
  return new Response('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
}

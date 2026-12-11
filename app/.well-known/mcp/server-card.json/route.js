import { agentTools } from '../../../../src/lib/agent-tools';
import { siteConfig } from '../../../../src/lib/site-config';

// MCP Server Card (SEP-1649 / SEP-2127): lets agents discover the MCP server at /api/mcp.
export function GET() {
  const card = {
    serverInfo: {
      name: 'multigym-premium',
      title: siteConfig.name,
      version: '1.0.0',
    },
    description: `Read-only information about ${siteConfig.name} (Dhaka, Bangladesh): membership plans and prices, services, branch locations and contact details.`,
    protocolVersion: '2025-11-25',
    transport: {
      type: 'streamable-http',
      endpoint: `${siteConfig.url}/api/mcp`,
    },
    endpoint: `${siteConfig.url}/api/mcp`,
    // Tools only – this server has no resources or prompts.
    capabilities: {
      tools: { listChanged: false },
    },
    authentication: { required: false },
    tools: agentTools.map(({ name, title, description }) => ({ name, title, description })),
    documentationUrl: `${siteConfig.url}/llms.txt`,
    websiteUrl: siteConfig.url,
    iconUrl: `${siteConfig.url}/logo.png`,
  };

  return Response.json(card, {
    headers: {
      'Cache-Control': 'public, max-age=3600',
      'Access-Control-Allow-Origin': '*',
    },
  });
}

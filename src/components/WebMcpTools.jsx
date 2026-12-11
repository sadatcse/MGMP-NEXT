"use client";
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { agentTools } from '../lib/agent-tools';
import { keyPages } from '../lib/agent-content';
import { membershipPlans } from '../data/pricing';

// WebMCP (https://webmachinelearning.github.io/webmcp/): exposes site tools to
// in-browser AI agents. Feature-detected – does nothing in browsers without the API.

const textResult = (text) => ({ content: [{ type: 'text', text }] });

export default function WebMcpTools() {
  const router = useRouter();

  useEffect(() => {
    const modelContext =
      (typeof document !== 'undefined' && document.modelContext) ||
      (typeof navigator !== 'undefined' && navigator.modelContext);
    if (!modelContext || typeof modelContext.registerTool !== 'function') return;

    const controller = new AbortController();
    const pagePaths = keyPages.map((p) => p.path);
    const planIds = membershipPlans.map((p) => p.id);

    const tools = [
      // Read-only data tools (same as the MCP server at /api/mcp).
      ...agentTools.map((tool) => ({
        name: tool.name,
        description: tool.description,
        inputSchema: tool.inputSchema,
        annotations: { readOnlyHint: true },
        execute: async (args) => textResult(tool.run(args || {})),
      })),
      {
        name: 'open_page',
        description: `Navigate to a page on the Multigym Premium website. Pages: ${keyPages.map((p) => `${p.path} (${p.title})`).join(', ')}.`,
        inputSchema: {
          type: 'object',
          properties: { path: { type: 'string', enum: pagePaths, description: 'Path of the page to open.' } },
          required: ['path'],
          additionalProperties: false,
        },
        execute: async ({ path } = {}) => {
          if (!pagePaths.includes(path)) return textResult(`Unknown page "${path}". Valid pages: ${pagePaths.join(', ')}`);
          router.push(path);
          return textResult(`Opened ${path}`);
        },
      },
      {
        name: 'start_membership_signup',
        description:
          'Open the membership signup form with a plan pre-selected. The visitor fills in and submits the form themselves. Use list_membership_plans to see plan ids and prices.',
        inputSchema: {
          type: 'object',
          properties: { plan_id: { type: 'string', enum: planIds, description: 'Membership plan id.' } },
          required: ['plan_id'],
          additionalProperties: false,
        },
        execute: async ({ plan_id } = {}) => {
          if (!planIds.includes(plan_id)) return textResult(`Unknown plan "${plan_id}". Valid plans: ${planIds.join(', ')}`);
          router.push(`/signup?package=${encodeURIComponent(plan_id)}`);
          return textResult(`Opened the signup form for plan "${plan_id}".`);
        },
      },
    ];

    for (const tool of tools) {
      try {
        // registerTool may return a Promise (newer builds) or nothing (older builds).
        Promise.resolve(modelContext.registerTool(tool, { signal: controller.signal })).catch(() => {});
      } catch {
        // Ignore: e.g. a tool with this name already exists in this document.
      }
    }

    return () => {
      controller.abort();
      // Older builds without AbortSignal support.
      if (typeof modelContext.unregisterTool === 'function') {
        for (const tool of tools) {
          try { modelContext.unregisterTool(tool.name); } catch { /* already removed */ }
        }
      }
    };
  }, [router]);

  return null;
}

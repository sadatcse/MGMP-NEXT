// Read-only tools for AI agents. Shared by the in-browser WebMCP registration
// (src/components/WebMcpTools.jsx) and the MCP server (app/api/mcp/route.js).
// Pure data – no DOM or server-only APIs – so it runs in both environments.

import { siteConfig } from './site-config';
import { branches } from '../data/branches';
import { membershipPlans, formatBdt } from '../data/pricing';
import { services } from '../data/services';

const SITE = siteConfig.url;
const json = (value) => JSON.stringify(value, null, 2);

export const agentTools = [
  {
    name: 'list_membership_plans',
    title: 'List membership plans',
    description:
      'List Multigym Premium membership plans with prices in Bangladeshi Taka (BDT) and the signup link for each plan.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: () =>
      json(
        membershipPlans.map((p) => ({
          id: p.id,
          name: p.name,
          price: p.price,
          currency: 'BDT',
          display_price: formatBdt(p.price),
          note: p.note,
          signup_url: `${SITE}/signup?package=${p.id}`,
        }))
      ),
  },
  {
    name: 'list_services',
    title: 'List services',
    description:
      'List the services and facilities offered by Multigym Premium (InBody test, nutrition, personal training, classes, etc.), including prices where they apply.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: () =>
      json(
        services.map((s) => ({
          id: s.id,
          title: s.title,
          description: s.description,
          ...(s.pricing && { pricing: s.pricing.map(({ label, price }) => ({ label, price })) }),
        }))
      ),
  },
  {
    name: 'list_branches',
    title: 'List branches',
    description:
      'List Multigym Premium branch locations in Dhaka with address, phone number and Google Maps link. Optionally filter by a search term such as "Lalmatia".',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Optional text to match against branch name or address.' },
      },
      additionalProperties: false,
    },
    run: (args = {}) => {
      const q = typeof args.query === 'string' ? args.query.trim().toLowerCase() : '';
      const list = q
        ? branches.filter((b) => `${b.name} ${b.address}`.toLowerCase().includes(q))
        : branches;
      return json(
        list.map((b) => ({ name: b.name, address: b.address, phone: b.tel, map_url: b.mapUrl }))
      );
    },
  },
  {
    name: 'get_contact_info',
    title: 'Get contact information',
    description: 'Get Multigym Premium phone numbers, email address, main address and social media links.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: () =>
      json({
        phone: siteConfig.business.displayPhone,
        email: siteConfig.business.email,
        address: `${siteConfig.business.streetAddress}, ${siteConfig.business.addressLocality}, ${siteConfig.business.addressRegion} ${siteConfig.business.postalCode}, Bangladesh`,
        contact_page: `${SITE}/contactus`,
        social: siteConfig.social,
      }),
  },
];

export function findAgentTool(name) {
  return agentTools.find((t) => t.name === name);
}

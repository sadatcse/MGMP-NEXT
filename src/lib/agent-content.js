// Machine-readable descriptions of the site for search engines and AI agents:
// JSON-LD structured data, /llms.txt, and Markdown versions of key pages
// (served when a client sends `Accept: text/markdown`, see proxy.js).
// Everything is derived from the shared data modules so prices and details stay in sync.

import { siteConfig } from './site-config';
import { branches } from '../data/branches';
import { membershipPlans, PRICE_CURRENCY, formatBdt } from '../data/pricing';
import { services } from '../data/services';

const SITE = siteConfig.url;
const abs = (path) => `${SITE}${path}`;

// Branches that have their own page under app/branches/.
const BRANCH_PAGES = new Set(['shiya-masjid', 'lalmatia']);
const branchUrl = (branch) => (BRANCH_PAGES.has(branch.slug) ? abs(`/branches/${branch.slug}`) : null);

export const keyPages = [
  { path: '/', title: 'Home', description: 'Overview of Multigym Premium: memberships, services, branches and trainers.' },
  { path: '/service', title: 'Services', description: 'Facilities and services, including InBody body-composition testing and nutrition coaching, with prices.' },
  { path: '/trainers', title: 'Trainers', description: 'Certified master trainers and their specialities.' },
  { path: '/aboutus/about', title: 'About us', description: 'History, mission and team of Multigym Premium.' },
  { path: '/branches/shiya-masjid', title: 'Shiya Masjid Branch', description: 'Address, phone and map for the Shiya Masjid (Mohammadpur) branch.' },
  { path: '/branches/lalmatia', title: 'Lalmatia Branch', description: 'Address, phone and map for the Lalmatia branch.' },
  { path: '/explore', title: 'Equipment', description: 'Cardio and strength equipment available at the club.' },
  { path: '/blog', title: 'Blog', description: 'Fitness, training and nutrition articles.' },
  { path: '/notice', title: 'Notices', description: 'Club announcements and schedule changes.' },
  { path: '/contactus', title: 'Contact', description: 'Phone, email and contact form.' },
  { path: '/legal/refundpolicy', title: 'Refund policy', description: 'Membership refund terms.' },
  { path: '/legal/termsofuse', title: 'Terms of use', description: 'Website and membership terms.' },
];

/* ------------------------------------------------------------------ */
/* JSON-LD                                                             */
/* ------------------------------------------------------------------ */

const ORG_ID = `${SITE}/#organization`;
const WEBSITE_ID = `${SITE}/#website`;
const CLUB_ID = `${SITE}/#healthclub`;
const CATALOG_ID = `${SITE}/#memberships`;

function branchNode(branch) {
  return {
    '@type': ['HealthClub', 'LocalBusiness'],
    '@id': `${SITE}/#branch-${branch.slug}`,
    name: `${siteConfig.name} – ${branch.name}`,
    url: branchUrl(branch) || SITE,
    telephone: branch.tel,
    hasMap: branch.mapUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: branch.address,
      addressLocality: 'Dhaka',
      addressCountry: 'BD',
    },
    parentOrganization: { '@id': ORG_ID },
    priceRange: `${formatBdt(Math.min(...membershipPlans.map((p) => p.price)))} – ${formatBdt(Math.max(...membershipPlans.map((p) => p.price)))}`,
  };
}

export function buildJsonLd() {
  const b = siteConfig.business;
  const offers = membershipPlans.map((plan) => ({
    '@type': 'Offer',
    name: plan.name,
    description: plan.note,
    price: plan.price,
    priceCurrency: PRICE_CURRENCY,
    availability: 'https://schema.org/InStock',
    url: abs(`/signup?package=${plan.id}`),
    seller: { '@id': ORG_ID },
  }));

  const serviceNodes = services.map((service) => ({
    '@type': 'Service',
    '@id': `${SITE}/service#${service.id}`,
    name: service.title,
    description: service.description,
    serviceType: service.title,
    provider: { '@id': CLUB_ID },
    areaServed: { '@type': 'City', name: 'Dhaka' },
    url: abs('/service'),
    ...(service.pricing && {
      offers: service.pricing.map((p) => ({
        '@type': 'Offer',
        name: `${service.title} – ${p.label}`,
        price: p.amount,
        priceCurrency: PRICE_CURRENCY,
      })),
    }),
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: b.legalName,
        url: SITE,
        logo: { '@type': 'ImageObject', url: abs('/logo.png') },
        image: abs(siteConfig.ogImage),
        description: siteConfig.description,
        email: b.email,
        telephone: b.phone,
        address: {
          '@type': 'PostalAddress',
          streetAddress: b.streetAddress,
          addressLocality: b.addressLocality,
          addressRegion: b.addressRegion,
          postalCode: b.postalCode,
          addressCountry: b.addressCountry,
        },
        contactPoint: branches.map((branch) => ({
          '@type': 'ContactPoint',
          contactType: 'customer service',
          telephone: branch.tel,
          areaServed: 'BD',
          availableLanguage: ['en', 'bn'],
          name: branch.name,
        })),
        sameAs: Object.values(siteConfig.social),
        department: [{ '@id': CLUB_ID }, ...branches.filter((br) => br.slug !== 'shiya-masjid').map((br) => ({ '@id': `${SITE}/#branch-${br.slug}` }))],
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: siteConfig.name,
        url: SITE,
        description: siteConfig.description,
        publisher: { '@id': ORG_ID },
        inLanguage: 'en',
      },
      {
        '@type': ['HealthClub', 'LocalBusiness'],
        '@id': CLUB_ID,
        name: b.legalName,
        url: SITE,
        image: abs(siteConfig.ogImage),
        logo: abs('/logo.png'),
        telephone: b.phone,
        email: b.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: b.streetAddress,
          addressLocality: b.addressLocality,
          addressRegion: b.addressRegion,
          postalCode: b.postalCode,
          addressCountry: b.addressCountry,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: siteConfig.geo.latitude,
          longitude: siteConfig.geo.longitude,
        },
        hasMap: branches.find((br) => br.slug === 'shiya-masjid')?.mapUrl,
        priceRange: branchNode(branches[0]).priceRange,
        currenciesAccepted: PRICE_CURRENCY,
        parentOrganization: { '@id': ORG_ID },
        sameAs: Object.values(siteConfig.social),
        hasOfferCatalog: { '@id': CATALOG_ID },
        makesOffer: offers,
      },
      ...branches.filter((br) => br.slug !== 'shiya-masjid').map(branchNode),
      {
        '@type': 'OfferCatalog',
        '@id': CATALOG_ID,
        name: 'Membership plans',
        url: abs('/#membership'),
        itemListElement: offers,
      },
      ...serviceNodes,
    ],
  };
}

/* ------------------------------------------------------------------ */
/* Markdown building blocks                                            */
/* ------------------------------------------------------------------ */

function pricingTableMd() {
  const rows = membershipPlans.map((p) => `| ${p.name} | ${formatBdt(p.price)} | ${p.note} | ${abs(`/signup?package=${p.id}`)} |`);
  return ['| Plan | Price | Notes | Sign up |', '| --- | --- | --- | --- |', ...rows].join('\n');
}

function servicesMd({ detailed = false } = {}) {
  return services
    .map((s) => {
      const head = `- **${s.title}**${detailed ? `: ${s.description}` : ''}`;
      const prices = s.pricing ? `\n${s.pricing.map((p) => `  - ${p.label}: ${p.price}`).join('\n')}` : '';
      return head + prices;
    })
    .join('\n');
}

function branchesMd() {
  return branches
    .map((br) => `- **${br.name}**: ${br.address}. Phone: ${br.tel}. Map: ${br.mapUrl}.${branchUrl(br) ? ` Page: ${branchUrl(br)}` : ''}`)
    .join('\n');
}

function contactMd() {
  const b = siteConfig.business;
  return [
    `- Phone: ${b.displayPhone}`,
    `- Email: ${b.email}`,
    `- Address (main branch): ${b.streetAddress}, ${b.addressLocality}, ${b.addressRegion} ${b.postalCode}, Bangladesh`,
    `- Facebook: ${siteConfig.social.facebook}`,
    `- Instagram: ${siteConfig.social.instagram}`,
  ].join('\n');
}

function pagesMd() {
  return keyPages.map((p) => `- [${p.title}](${abs(p.path)}): ${p.description}`).join('\n');
}

/* ------------------------------------------------------------------ */
/* llms.txt                                                            */
/* ------------------------------------------------------------------ */

export function buildLlmsTxt() {
  return `# ${siteConfig.name}

> ${siteConfig.description}

Multigym Premium is a fitness club in Dhaka, Bangladesh, with branches in Mohammadpur (Shiya Masjid) and Lalmatia, plus the Power Fit branch in Adabor. Prices are in Bangladeshi Taka (BDT). The home, services, contact and branch pages also return Markdown when requested with \`Accept: text/markdown\`.

## Key pages

${pagesMd()}

## Membership pricing

${pricingTableMd()}

## Services

${servicesMd()}

## Branches

${branchesMd()}

## Contact

${contactMd()}

## For agents

- [MCP server card](${abs('/.well-known/mcp/server-card.json')}): read-only MCP server with tools for plans, services, branches and contact details.
- [Sitemap](${abs('/sitemap.xml')})

## Optional

- [Notices](${abs('/notice')}): latest announcements
- [Cookie policy](${abs('/legal/cookiepolicy')})
- [App privacy policy](${abs('/legal/appprivacypolicy')})
`;
}

/* ------------------------------------------------------------------ */
/* Markdown page representations                                       */
/* ------------------------------------------------------------------ */

const markdownPages = {
  '/': () => `# ${siteConfig.name} – Elite Fitness Club in Dhaka

${siteConfig.description}

## Membership plans

${pricingTableMd()}

## Services

${servicesMd()}

Details: ${abs('/service')}

## Branches

${branchesMd()}

## Contact

${contactMd()}

## More pages

${pagesMd()}
`,

  '/service': () => `# Services – ${siteConfig.name}

${servicesMd({ detailed: true })}

## Membership plans

${pricingTableMd()}
`,

  '/contactus': () => `# Contact ${siteConfig.name}

${contactMd()}

## Branches

${branchesMd()}

Send a message with the form at ${abs('/contactus')}.
`,
};

for (const br of branches.filter((b) => BRANCH_PAGES.has(b.slug))) {
  markdownPages[`/branches/${br.slug}`] = () => `# ${br.name} – ${siteConfig.name}

- Address: ${br.address}
- Phone: ${br.phone} (${br.tel})
- Map: ${br.mapUrl}

## Membership plans

${pricingTableMd()}

## Other branches

${branchesMd()}
`;
}

const normalizePath = (pathname) => (pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname);

export function hasMarkdownPage(pathname) {
  return Object.prototype.hasOwnProperty.call(markdownPages, normalizePath(pathname));
}

export function buildMarkdownPage(pathname) {
  const build = markdownPages[normalizePath(pathname)];
  return build ? build() : null;
}

// Rough token estimate (~4 characters per token) for the x-markdown-tokens header.
export const estimateTokens = (text) => Math.ceil(text.length / 4);

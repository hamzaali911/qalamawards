import type { APIRoute } from 'astro';
import { site } from '../data/site';

/**
 * /llms.txt: a plain-text summary of the award for AI assistants and other machine readers.
 * It is built from the same data as the pages, so it cannot drift from what the site says.
 */
export const GET: APIRoute = () => {
  const page = (path: string) => new URL(path, site.url).href;
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.intro}`,
    '',
    '## Key facts',
    `- Current edition: ${site.edition}`,
    `- Who can enter: independent publishers, self-published authors, small presses, and university presses, worldwide`,
    `- Categories: ${site.categories.length}, in ${site.categoryGroups.length} groups (${site.categoryGroups.map((group) => group.title).join(', ')})`,
    `- Entry fee: ${site.feeDisplay} per category, charged separately for each category entered. ${site.currencyNote}`,
    `- Prize: ${site.prize.items[0].text}`,
    `- Submissions close: ${site.deadlineDisplay}`,
    `- Results announced: ${site.resultsDisplay}`,
    `- Payment: ${site.payment.method.toLowerCase()}`,
    '',
    '## Eligibility',
    ...site.eligibility.map((rule) => `- ${rule}`),
    '',
    '## Sending the book',
    site.deliveryNote,
    ...site.offices.map((office) => `- ${office.region}: ${office.contact}, ${office.address.join(', ')}. Phone ${office.phone}`),
    '',
    '## Categories',
    ...site.categoryGroups.map((group) => `- ${group.title}: ${group.categories.map((category) => category.name).join('; ')}`),
    '',
    '## Contact',
    `- Email: ${site.email}`,
    `- WhatsApp: ${site.whatsapp.display}`,
    ...site.social.map((channel) => `- ${channel.name}: ${channel.url}`),
    '',
    '## Key pages',
    `- [Submit your book](${page('/submit/')}): the entry form`,
    `- [Guidelines](${page('/guidelines/')}): eligibility, fees, how to enter, where to send the book`,
    `- [Categories](${page('/categories/')}): all ${site.categories.length} categories with descriptions`,
    ...site.categoryGroups.map((group) => `- [${group.title} categories](${page(`/categories/${group.slug}/`)}): ${group.blurb}`),
    `- [FAQ](${page('/faq/')}): common questions about entering`,
    `- [About](${page('/about/')}): why the award exists`,
    `- [Contact](${page('/contact/')}): the awards office and regional offices`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

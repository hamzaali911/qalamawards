import { site } from '../data/site';

const submitUrl = new URL('/submit/', site.url).href;

/**
 * The entry itself, for search engines: what it is, who it is for, what it costs and when it
 * closes. schema.org has no type for an award programme, and Event is for things people attend,
 * so this is described as a service with a priced offer. Use it only on pages that show these
 * facts to visitors.
 */
export const entrySchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: `${site.edition} book award entry`,
  serviceType: 'Book award',
  description: `Entry to the ${site.edition}, a book award with ${site.categories.length} categories. Submissions close ${site.deadlineDisplay}; results are announced ${site.resultsDisplay}.`,
  provider: { '@id': `${site.url}/#organization` },
  areaServed: 'Worldwide',
  audience: {
    '@type': 'Audience',
    audienceType: 'Independent publishers, self-published authors, small presses, and university presses',
  },
  url: submitUrl,
  offers: {
    '@type': 'Offer',
    name: 'Entry fee, per category',
    price: site.fee.toFixed(2),
    priceCurrency: 'USD',
    validThrough: `${site.deadline}T23:59:59Z`,
    url: submitUrl,
  },
};

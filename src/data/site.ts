/**
 * Single source of truth for the facts shown on the site.
 * Edit values here; every page reads from this file.
 */

export interface Category {
  slug: string;
  numeral: string;
  name: string;
  /** Short definitional blurb. Draft copy: review before launch. */
  description: string;
}

export interface Office {
  region: string;
  /** Contact person for deliveries, or null if not yet announced. */
  contact: string | null;
  phone: string | null;
  /** Postal address lines for book deliveries, or null if not yet announced. */
  address: string[] | null;
}

export const site = {
  name: 'Qalam Awards',
  edition: 'Qalam Award 2026',
  year: 2026,
  tagline: 'For books worth the ink',
  url: 'https://qalamawards.org',
  description:
    'Qalam Award 2026 is open to independent publishers, self-published authors, small presses, and university presses worldwide. Six categories. Submissions close 25 December 2026.',
  intro:
    'Open to independent publishers, self-published authors, small presses, and university presses worldwide, the award celebrates the creativity, diversity, and quality shaping today’s publishing landscape.',

  /** Fee per category, as supplied. */
  fee: 89,
  feeDisplay: '$89',

  /** ISO date; the deadline is treated as the end of this day. */
  deadline: '2026-12-25',
  deadlineDisplay: '25 December 2026',

  emails: {
    general: 'qalamawards@gmail.com',
    submissions: 'submission@qalamawards.org',
  },
  whatsapp: {
    display: '+1 307 291 4664',
    link: 'https://wa.me/13072914664',
  },

  /**
   * Optional URL that accepts a JSON POST of the entry form.
   * Leave empty to have the form prepare an email to the submissions address instead.
   */
  formEndpoint: '',

  categories: [
    {
      slug: 'non-fiction',
      numeral: 'I',
      name: 'Non-Fiction',
      description:
        'Narrative and general non-fiction, including memoir, biography, history, essays, science, and ideas.',
    },
    {
      slug: 'fiction',
      numeral: 'II',
      name: 'Fiction',
      description: 'Novels, novellas, and short story collections in any genre.',
    },
    {
      slug: 'poetry',
      numeral: 'III',
      name: 'Poetry',
      description: 'Collections of poetry by a single poet, in any form or tradition.',
    },
    {
      slug: 'translated-literature',
      numeral: 'IV',
      name: 'Translated Literature',
      description: 'Translated works of fiction, non-fiction, or poetry.',
    },
    {
      slug: 'kids-story-book',
      numeral: 'V',
      name: 'Kids Story Book',
      description: 'Picture books and story books written for children.',
    },
    {
      slug: 'kids-pop-up-books',
      numeral: 'VI',
      name: 'Kids Pop-Up Books',
      description: 'Pop-up, movable, and paper-engineered books for children.',
    },
  ] satisfies Category[],

  /** Eligibility rules, as supplied. */
  eligibility: [
    'Submissions must be made through the Qalam Award submission page.',
    'A completed submission form must be submitted, including the book’s title, author, and ISBN.',
    'A brief description of the book and a statement on why it should be considered for the award must be provided.',
    'Submissions must be made by the deadline specified on the submission page.',
    'Self-published books are eligible for submission.',
  ],

  offices: [
    {
      region: 'Pakistan',
      contact: 'Mr Hamza Khalid',
      phone: '+92 332 0066066',
      address: [
        'Office 1, First Floor',
        '921-C Faisal Town',
        'Moulana Shoukat Ali Road',
        'Lahore, Pakistan',
      ],
    },
    {
      region: 'United Kingdom',
      contact: 'Mr Ali Isaac',
      phone: '+44 7405 425325',
      address: ['1 Felicia Way', 'Grays, Essex', 'RM16 4JE', 'United Kingdom'],
    },
    {
      region: 'United States',
      contact: null,
      phone: null,
      address: null,
    },
  ] satisfies Office[],

  /** Bank accounts that receive the entry fee, by region. Regions listed in `pendingRegions` have no account yet. */
  payment: {
    method: 'Bank transfer',
    note: 'Quote your submission reference with the payment.',
    accounts: [
      {
        region: 'Pakistan',
        details: [
          { label: 'Bank', value: 'United Bank Ameen' },
          { label: 'Account title', value: 'The Book Enterprises' },
          { label: 'IBAN', value: 'PK48UNIL0109000386855713', mono: true },
        ],
      },
      {
        region: 'United Kingdom',
        details: [
          { label: 'Account number', value: '28709628', mono: true },
          { label: 'Sort code', value: '04-06-05', mono: true },
          {
            label: 'Bank address',
            value: '4th Floor, The Featherstone Building, 66 City Road, London EC1Y 2AL',
          },
        ],
      },
    ] as { region: string; details: { label: string; value: string; mono?: boolean }[] }[],
    pendingRegions: ['United States'],
  },

  /** Listed as supplied. Publish only with each organisation's agreement. */
  supporters: ['Barnes & Noble', 'Apple Books', 'Kobo', 'Allaric', 'Bookshop.org'],
};

export type Site = typeof site;

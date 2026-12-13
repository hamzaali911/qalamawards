import sealGoldUrl from '../../brand/logo/qalam-awards-seal-gold.svg?url';
import sealNavyUrl from '../../brand/logo/qalam-awards-seal-navy.svg?url';
import sealOneColourUrl from '../../brand/logo/qalam-awards-seal-one-colour.svg?url';
import { entryEndpoint } from '../lib/mail-config';
import { categories, categoryGroups } from './categories';

export type { Category, CategoryGroup } from './categories';

const groupTitles = categoryGroups.map((group) => group.title);
const groupList = `${groupTitles.slice(0, -1).join(', ')}, and ${groupTitles[groupTitles.length - 1]}`;

/** Set when the server can email entries to the awards office; empty otherwise. */
const formEndpoint = entryEndpoint();

/** Who pays for postage and how many copies to send, as worded by the organiser. */
const deliveryNote =
  'Entrants cover the cost of sending their book. Please send 1 physical copy, marked with your submission reference, to the address nearest you: Lahore (Pakistan) or Grays (UK).';

export interface Office {
  region: string;
  /** Contact person for deliveries. */
  contact: string;
  phone: string;
  /** Postal address lines for book deliveries. */
  address: string[];
  /** The same address in parts, for machine-readable markup. */
  street: string;
  locality: string;
  postalCode?: string;
  /** ISO 3166-1 alpha-2. */
  countryCode: string;
}

export interface Pillar {
  title: string;
  text: string;
}

export interface Faq {
  q: string;
  a: string;
  /** Shown in the short list on the home page. */
  featured?: boolean;
}

export interface FaqGroup {
  slug: string;
  title: string;
  items: Faq[];
}

export interface FitItem {
  title: string;
  text: string;
}

export const site = {
  name: 'Qalam Awards',
  edition: 'Qalam Awards 2026',
  year: 2026,
  tagline: 'For books worth the ink',
  url: 'https://qalamawards.org',
  /**
   * Google Search Console ownership token, rendered as a meta tag on every page.
   * Keep it: Google re-checks it, and removing it un-verifies the site.
   */
  googleSiteVerification: 'H9cOZFrn3sD7sFEGEB8P8XlItKcOR_7muRqt_Z1EWyk',

  /** Home page <title>. Says what the award is, for search results. */
  homeTitle: 'Qalam Awards 2026 | International Book Award for Independent Authors & Publishers',
  /** Default meta description. Kept under about 155 characters so search results show it whole. */
  description:
    `Enter the Qalam Awards 2026: an international book award for independent authors, self-published books and small presses. ${categories.length} categories. Entries close 25 Dec 2026.`,
  /** Home page hero. Kept to the length of the original line so the buttons stay in view. */
  heroLede:
    'A book award open to independent publishers, self-published authors, small presses, and university presses worldwide, celebrating the creativity, diversity, and quality shaping today’s publishing landscape.',
  intro:
    'Qalam Awards 2026 is a book award open to independent publishers, self-published authors, small presses, and university presses worldwide. It celebrates the creativity, diversity, and quality shaping today’s publishing landscape.',

  /** Fee per category, as supplied. */
  fee: 89.99,
  feeDisplay: '$89.99',
  /** As confirmed by the organiser. */
  currencyNote: 'All fees are in US dollars (USD).',

  /** ISO date; the deadline is treated as the end of this day. */
  deadline: '2026-12-25',
  deadlineDisplay: '25 December 2026',

  /** When results are announced. ISO date and display form. */
  resultsDate: '2027-02-05',
  resultsDisplay: '5 February 2027',

  /** What the winner receives, as supplied by the organiser. One overall prize, not one per category. */
  prize: {
    amount: 1000,
    amountDisplay: '$1,000',
    items: [
      { title: 'Award money', text: 'One overall prize of $1,000, paid in US dollars (USD). It is a single award across all categories, not one per category.' },
      { title: 'Social recognition', text: 'The winning book and its author are announced and recognised on the Qalam Awards social channels.' },
      { title: 'The award stamp', text: 'The Qalam Award stamp, to display on the cover of the winning book.' },
    ],
  },

  /** One address for enquiries and submissions. */
  email: 'submissions@qalamawards.org',
  whatsapp: {
    display: '+1 307 291 4664',
    link: 'https://wa.me/13072914664',
  },

  /**
   * Social channels, shown in the footer and on the contact page.
   */
  social: [
    { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/company/145586584/' },
    { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/profile.php?id=61597376014135' },
    { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/qalamawards' },
  ] as { name: string; icon: 'linkedin' | 'instagram' | 'facebook'; url: string }[],

  /**
   * Where the entry form posts to. Set when the mail settings exist (see src/lib/mail-config.ts):
   * the entry is then emailed to the submissions address by the server. Empty otherwise, and the
   * form prepares an email for the entrant to send instead.
   */
  formEndpoint,

  /** Shown wherever the site says where to send the book. */
  deliveryNote,

  /** Shown to sponsored entrants: the code waives the fee, not the postage. */
  sponsoredPostageNote: 'A sponsored entry waives the entry fee only. The cost of sending your book is still yours.',

  /** Shown beside the sponsored-entry code field on the submission form. */
  sponsoredNote: 'Sponsored entries are by invitation only. If you have been given a code, enter it here.',

  /**
   * Meta (Facebook) Pixel ID for the "Qalam Awards Website" pixel. It loads only after a visitor
   * accepts cookies. Leave empty to switch tracking and the cookie banner off.
   */
  metaPixelId: '1477991112070081',

  /**
   * Google Analytics 4 measurement ID for the "Qalam Awards Website" stream. Like the pixel, it
   * loads only after a visitor accepts cookies. Leave empty to switch it off.
   */
  googleAnalyticsId: 'G-2YYMYFZ6Q7',

  seals: {
    gold: sealGoldUrl,
    navy: sealNavyUrl,
    oneColour: sealOneColourUrl,
  },

  /** Defined in ./categories.ts. */
  categories,
  categoryGroups,

  /** Eligibility rules, as supplied by the organiser. */
  eligibility: [
    'Submissions must be made through the Qalam Award submission page.',
    'A completed submission form must be submitted, including the book’s title, author, and ISBN.',
    'A brief description of the book and a statement on why it should be considered for the award must be provided.',
    'Submissions must be made by the deadline specified on the submission page.',
    'Self-published books are eligible for submission.',
  ],

  /** Regional offices that receive physical copies. */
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
      street: 'Office 1, First Floor, 921-C Faisal Town, Moulana Shoukat Ali Road',
      locality: 'Lahore',
      countryCode: 'PK',
    },
    {
      region: 'United Kingdom',
      contact: 'Mr Ali Isaac',
      phone: '+44 7405 425325',
      address: ['1 Felicia Way', 'Grays', 'RM16 4JE', 'Essex, United Kingdom'],
      street: '1 Felicia Way',
      locality: 'Grays',
      postalCode: 'RM16 4JE',
      countryCode: 'GB',
    },
  ] satisfies Office[],

  /** Bank-transfer details per region. */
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
  },

  /**
   * Why-the-award-exists narrative. Draft copy written for the organiser:
   * it makes no claims about judges or past winners. Review before launch.
   */
  story: {
    kicker: 'Why the Qalam Awards exist',
    headline: 'Every book begins as an act of faith',
    paragraphs: [
      'Long before a book has a cover or a price, it is one person at a desk, writing in the hours left over after work and family, with no promise that anyone will ever read a page of it. A book takes years. It takes a good part of a life.',
      'Then it is published, and the silence begins. A small press has no marketing department. A self-published author has no publicist. The book may be every bit as good as the ones on the front table of the bookshop, and almost no one knows it exists.',
      'The Qalam Awards exist to find those books. Qalam is the Arabic and Urdu word for pen, and our purpose is as plain as the name: to read independent books closely, and to say in public which ones were worth the ink.',
    ],
    pull: 'Good books are rarely turned down by readers. They are simply never found.',
  },

  /** What recognition does for a book. Draft copy; review before launch. */
  benefits: [
    {
      title: 'A second life for the book',
      text: 'Most books get one short season of attention, and many independent books get none. An award gives people a reason to talk about a book again, long after its launch.',
    },
    {
      title: 'A reason to pick it up',
      text: 'Readers cannot choose a book they have never heard of. Recognition is a signpost: a reason for a reader, a bookseller or a librarian to take a chance on an unfamiliar name.',
    },
    {
      title: 'Proof for the author',
      text: 'Most writing is done without applause. An award is someone outside your own circle saying that the work stands up, and that stays with a writer through the next book.',
    },
    {
      title: 'A fairer shelf',
      text: 'Small presses and self-published authors take the risks that keep literature varied. Honouring their best books helps keep those voices in print.',
    },
  ] satisfies Pillar[],

  /** Who the award suits, and who it does not. Built from the eligibility rules. */
  fit: {
    yes: [
      {
        title: 'You have a published book you believe in',
        text: 'It has an ISBN, and it says something you would stand behind in front of any reader.',
      },
      {
        title: 'You publish independently',
        text: 'You are a self-published author, an independent publisher, a small press or a university press, anywhere in the world.',
      },
      {
        title: 'You want the book to reach further',
        text: 'You are looking for recognition that gives readers, booksellers and libraries a reason to notice it.',
      },
      {
        title: 'You are ready to make its case',
        text: 'The entry form asks for a brief description and a short statement on why the book should be considered. You know what you would say.',
      },
    ],
    no: [
      {
        title: 'You want a guaranteed award',
        text: 'Every entry is evaluated. Paying the entry fee does not guarantee that a book will be selected.',
      },
      {
        title: 'Your book is still a manuscript',
        text: 'The submission form asks for an ISBN, so the award is for published books.',
      },
      {
        title: 'You cannot send a copy of the book',
        text: 'An entry is completed by sending one physical copy to one of the regional offices, at your own cost.',
      },
      {
        title: 'You cannot enter by 25 December 2026',
        text: 'Submissions must be made by the deadline shown on the submission page.',
      },
    ],
  } satisfies { yes: FitItem[]; no: FitItem[] },

  /**
   * FAQ built from the supplied facts. Questions on judging and refunds are left
   * out until the organiser supplies answers.
   */
  faqGroups: [
    {
      slug: 'eligibility',
      title: 'Eligibility',
      items: [
        {
          q: 'Who can enter?',
          a: 'Independent publishers, self-published authors, small presses, and university presses, from any country.',
          featured: true,
        },
        {
          q: 'Are self-published books eligible?',
          a: 'Yes. Self-published books are eligible for submission.',
          featured: true,
        },
        {
          q: 'Can I enter from outside Pakistan and the United Kingdom?',
          a: 'Yes. The award is open worldwide. Those two countries are only where the regional offices that receive books are located.',
        },
        {
          q: 'Does my book need an ISBN?',
          a: 'Yes. The submission form asks for the book’s title, author, and ISBN.',
        },
        {
          q: 'Can a publisher or agent enter a book for its author?',
          a: 'Yes. The submission form can be completed by the author, the publisher, or an agent or other representative.',
        },
        {
          q: 'Are translated books eligible?',
          a: 'Yes. Translated works of fiction, non-fiction, or poetry can be entered in the Translated Literature category.',
        },
        {
          q: 'Can I enter a book that is not in English?',
          a: 'Yes. There are categories for Urdu Literature and for Regional Language Books, alongside Translated Literature.',
        },
        {
          q: 'Are children’s books eligible?',
          a: 'Yes. There is a group of categories for children’s and young adult books, including Kids Story Book, Kids Pop-Up Books, Picture Book, Middle Grade, and Young Adult.',
        },
      ],
    },
    {
      slug: 'categories-and-fees',
      title: 'Categories and fees',
      items: [
        {
          q: 'What are the categories?',
          a: `There are ${categories.length} categories in ${categoryGroups.length} groups: ${groupList}. The full list is on the categories page.`,
        },
        {
          q: 'Can I enter one book in more than one category?',
          a: 'Yes. A book may be entered in more than one category. The fee is charged separately for each category entered.',
          featured: true,
        },
        {
          q: 'What does it cost to enter?',
          a: '$89.99 per category, in US dollars (USD).',
          featured: true,
        },
        {
          q: 'Can I enter more than one book?',
          a: 'Yes. Complete a separate submission form for each book. The $89.99 fee applies to each category entered for each book.',
        },
        {
          q: 'Does paying the fee guarantee an award?',
          a: 'No. Every entry is evaluated. Paying the entry fee does not guarantee that your book will be selected.',
          featured: true,
        },
      ],
    },
    {
      slug: 'entering',
      title: 'Entering',
      items: [
        {
          q: 'What do I need to submit?',
          a: 'A completed submission form with the book’s title, author, and ISBN, a brief description of the book, and a statement on why it should be considered for the award. Then pay the entry fee and send your books.',
        },
        {
          q: 'When is the deadline?',
          a: 'Submissions must be made by 25 December 2026.',
          featured: true,
        },
        {
          q: 'What is a submission reference?',
          a: 'When you complete the form you are given a reference that begins with QA26. Quote it with your payment and mark it on your parcel, so that the fee and the book can be matched to your entry.',
        },
        {
          q: 'What happens after I complete the form?',
          a: formEndpoint
            ? 'Your entry is sent to the awards office and a copy is emailed to you. The form shows your submission reference and your total fee. Then pay the fee by bank transfer and send one copy of your book.'
            : 'The form shows your submission reference and your total fee, and prepares an email with your entry to submissions@qalamawards.org. After sending it, pay the fee by bank transfer and send one copy of your book.',
        },
      ],
    },
    {
      slug: 'payment-and-delivery',
      title: 'Payment and delivery',
      items: [
        {
          q: 'How do I pay the entry fee?',
          a: 'By bank transfer. Quote your submission reference with the payment. Account details for Pakistan and the United Kingdom are on the guidelines page.',
        },
        {
          q: 'Where do I send my book?',
          a: 'To one of the regional offices: Lahore in Pakistan, or Grays, Essex in the United Kingdom. The full addresses are on the guidelines and contact pages.',
        },
        {
          q: 'How many copies do I send, and who pays for postage?',
          a: deliveryNote,
          featured: true,
        },
        {
          q: 'Which office should I use if I live in another country?',
          a: 'The one nearest you. If you are not sure, write to submissions@qalamawards.org or message us on WhatsApp before you post and we will tell you which office to use.',
        },
      ],
    },
    {
      slug: 'the-award',
      title: 'The award',
      items: [
        {
          q: 'What does the winner receive?',
          a: 'Award money of $1,000 (USD), recognition on the Qalam Awards social channels, and the Qalam Award stamp to display on the cover of the book.',
          featured: true,
        },
        {
          q: 'Is there a prize for each category?',
          a: 'No. The $1,000 is one overall prize across all categories, not one per category.',
        },
        {
          q: 'When are the results announced?',
          a: 'On 5 February 2027.',
          featured: true,
        },
        {
          q: 'What does Qalam mean?',
          a: 'Qalam is the Arabic and Urdu word for pen. The seal of the award shows a pen nib inside a laurel wreath.',
        },
        {
          q: 'Why does an award matter for an independent book?',
          a: 'Independent books are often published without a marketing budget, so good ones go unnoticed. Recognition gives readers, booksellers and libraries a reason to pick up a book they have not heard of.',
        },
        {
          q: 'How do I contact the awards office?',
          a: 'Email submissions@qalamawards.org or message us on WhatsApp on +1 307 291 4664.',
        },
      ],
    },
  ] satisfies FaqGroup[],
};

export type Site = typeof site;

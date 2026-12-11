import sealGoldUrl from '../../brand/logo/qalam-awards-seal-gold.svg?url';
import sealNavyUrl from '../../brand/logo/qalam-awards-seal-navy.svg?url';
import sealOneColourUrl from '../../brand/logo/qalam-awards-seal-one-colour.svg?url';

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
  /** As confirmed by the organiser. */
  currencyNote: 'All fees are in US dollars (USD).',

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

  seals: {
    gold: sealGoldUrl,
    navy: sealNavyUrl,
    oneColour: sealOneColourUrl,
  },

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

  /** Eligibility rules, as supplied by the organiser. */
  eligibility: [
    'Submissions must be made through the Qalam Award submission page.',
    'A completed submission form must be submitted, including the book’s title, author, and ISBN.',
    'A brief description of the book and a statement on why it should be considered for the award must be provided.',
    'Submissions must be made by the deadline specified on the submission page.',
    'Self-published books are eligible for submission.',
  ],

  /** Regional offices that receive physical copies. Null fields are not yet announced. */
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
      address: ['1 Felicia Way', 'Grays', 'RM16 4JE', 'Essex, United Kingdom'],
    },
    {
      region: 'United States',
      contact: null,
      phone: null,
      address: null,
    },
  ] satisfies Office[],

  /** Bank-transfer details per region. Null accounts are not yet announced. */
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

  /**
   * Named as supporters by the organiser. Listed as plain text, without
   * third-party logos. Publish only with each organisation's agreement.
   */
  supporters: ['Barnes & Noble', 'Apple Books', 'Kobo', 'Allaric', 'Bookshop.org'],

  /**
   * Why-the-award-exists narrative. Draft copy written for the organiser:
   * it makes no claims about prizes, judges or past winners. Review before launch.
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
        title: 'You cannot send copies of the book',
        text: 'An entry is completed by delivering copies to one of the regional offices.',
      },
      {
        title: 'You cannot enter by 25 December 2026',
        text: 'Submissions must be made by the deadline shown on the submission page.',
      },
    ],
  } satisfies { yes: FitItem[]; no: FitItem[] },

  /**
   * FAQ built from the supplied facts. Questions on judging, prizes, results,
   * refunds and number of copies are left out until the organiser supplies answers.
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
          q: 'Can I enter from outside Pakistan, the United Kingdom and the United States?',
          a: 'Yes. The award is open worldwide. Those three countries are only where the regional offices that receive books are located.',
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
          q: 'Are children’s books eligible?',
          a: 'Yes. There are two categories for children’s books: Kids Story Book and Kids Pop-Up Books.',
        },
      ],
    },
    {
      slug: 'categories-and-fees',
      title: 'Categories and fees',
      items: [
        {
          q: 'What are the categories?',
          a: 'There are six: Non-Fiction, Fiction, Poetry, Translated Literature, Kids Story Book, and Kids Pop-Up Books.',
        },
        {
          q: 'Can I enter one book in more than one category?',
          a: 'Yes. A book may be entered in more than one category. The fee is charged separately for each category entered.',
          featured: true,
        },
        {
          q: 'What does it cost to enter?',
          a: '$89 per category, in US dollars (USD).',
          featured: true,
        },
        {
          q: 'Can I enter more than one book?',
          a: 'Yes. Complete a separate submission form for each book. The $89 fee applies to each category entered for each book.',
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
          a: 'When you complete the form you are given a reference that begins with QA26. Quote it with your payment and mark it on your parcel, so that the fee and the books can be matched to your entry.',
        },
        {
          q: 'What happens after I complete the form?',
          a: 'The form shows your submission reference and your total fee, and prepares an email with your entry to submission@qalamawards.org. After sending it, pay the fee by bank transfer and deliver your books.',
        },
      ],
    },
    {
      slug: 'payment-and-delivery',
      title: 'Payment and delivery',
      items: [
        {
          q: 'How do I pay the entry fee?',
          a: 'By bank transfer. Quote your submission reference with the payment. Account details for Pakistan and the United Kingdom are on the guidelines page; United States details are to be announced.',
        },
        {
          q: 'Where do I send my books?',
          a: 'To one of the regional offices: Lahore in Pakistan, or Grays, Essex in the United Kingdom. The United States address is to be announced. The full addresses are on the guidelines and contact pages.',
        },
        {
          q: 'Which office should I use if I live in another country?',
          a: 'Ask the awards office before you post. Write to submission@qalamawards.org or message us on WhatsApp and we will tell you which office to use.',
        },
      ],
    },
    {
      slug: 'the-award',
      title: 'The award',
      items: [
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
          a: 'Email qalamawards@gmail.com for general enquiries or submission@qalamawards.org about an entry, or message us on WhatsApp on +1 307 291 4664.',
        },
      ],
    },
  ] satisfies FaqGroup[],
};

export type Site = typeof site;

/**
 * Award categories, in groups. The six categories first supplied by the organiser
 * are kept (Non-Fiction and Fiction are labelled "General" so they sit clearly
 * beside the genre categories). Descriptions are draft copy: review before launch.
 */

export interface CategoryInput {
  name: string;
  description: string;
}

export interface Category extends CategoryInput {
  slug: string;
  /** Position in the full list, zero-padded: "01" … */
  number: string;
  group: string;
}

export interface CategoryGroup {
  slug: string;
  title: string;
  blurb: string;
  /** A named award with its own page, shown apart from the general groups. */
  page?: string;
  categories: Category[];
}

const groupsInput: {
  slug: string;
  title: string;
  blurb: string;
  page?: string;
  categories: CategoryInput[];
}[] = [
  {
    slug: 'fiction',
    title: 'Fiction',
    blurb: 'Novels, novellas and stories, in every genre.',
    categories: [
      { name: 'General Fiction', description: 'Novels and novellas that do not sit in a single genre.' },
      { name: 'Literary Fiction', description: 'Fiction led by language, character and ideas.' },
      { name: 'Historical Fiction', description: 'Novels set in, and shaped by, an earlier period.' },
      { name: 'Romance', description: 'Novels in which a love story is the heart of the book.' },
      { name: 'Mystery, Crime & Thriller', description: 'Detective fiction, crime, suspense and thrillers.' },
      { name: 'Science Fiction & Fantasy', description: 'Speculative fiction, from hard science fiction to epic fantasy.' },
      { name: 'Horror & Supernatural', description: 'Horror, gothic and ghost stories.' },
      { name: 'Humour & Satire', description: 'Comic novels and satire.' },
      { name: 'Short Story Collection', description: 'Collections of short fiction by a single author.' },
      { name: 'Anthology', description: 'Collections of fiction, non-fiction or poetry by several authors.' },
      { name: 'Graphic Novel & Comics', description: 'Stories told in sequential art, for any age.' },
    ],
  },
  {
    slug: 'non-fiction',
    title: 'Non-Fiction',
    blurb: 'True stories, ideas, expertise and practical guidance.',
    categories: [
      { name: 'General Non-Fiction', description: 'Narrative and general non-fiction that does not sit in a single subject.' },
      { name: 'Biography & Memoir', description: 'Biography, autobiography and memoir.' },
      { name: 'History', description: 'Works of history for general or specialist readers.' },
      { name: 'True Crime', description: 'Non-fiction accounts of real crimes and investigations.' },
      { name: 'Politics & Current Affairs', description: 'Politics, society, journalism and reportage.' },
      { name: 'Philosophy & Essays', description: 'Philosophy, criticism and essay collections.' },
      { name: 'Religion & Spirituality', description: 'Books on faith, religious thought and spiritual life.' },
      { name: 'Business, Management & Economics', description: 'Business, leadership, entrepreneurship, finance and economics.' },
      { name: 'Self-Help & Personal Development', description: 'Practical guidance for work, habits, relationships and life.' },
      { name: 'Inspirational Writing', description: 'Motivational books and stories of courage and perseverance.' },
      { name: 'Health & Wellness', description: 'Health, medicine, mental health, fitness and wellbeing.' },
      { name: 'Parenting & Family', description: 'Books on raising children and on family life.' },
      { name: 'Science & Technology', description: 'Science, mathematics, technology and computing for general readers.' },
      { name: 'Nature & Environment', description: 'The natural world, climate and conservation.' },
      { name: 'Travel Writing', description: 'Travel narratives and books about place.' },
      { name: 'Food & Cookery', description: 'Cookbooks and writing about food and drink.' },
      { name: 'Art, Photography & Design', description: 'Illustrated books on art, photography, architecture and design.' },
      { name: 'Sport & Adventure', description: 'Sport, exploration and the outdoors.' },
      { name: 'Academic & Educational Books', description: 'Scholarly monographs, textbooks and reference works.' },
    ],
  },
  {
    slug: 'poetry-and-drama',
    title: 'Poetry & Drama',
    blurb: 'Verse and writing for performance.',
    categories: [
      { name: 'Poetry', description: 'Collections of poetry by a single poet, in any form or tradition.' },
      { name: 'Drama & Screenwriting', description: 'Published plays and screenplays.' },
    ],
  },
  {
    slug: 'children-and-young-adult',
    title: 'Children’s & Young Adult',
    blurb: 'Books for readers from their first pages to their late teens.',
    categories: [
      { name: 'Kids Story Book', description: 'Story books written for children.' },
      { name: 'Kids Pop-Up Books', description: 'Pop-up, movable and paper-engineered books for children.' },
      { name: 'Picture Book', description: 'Books for young children in which pictures carry the story.' },
      { name: 'Early Readers & Chapter Books', description: 'First independent reading, roughly ages 5 to 8.' },
      { name: 'Middle Grade', description: 'Fiction for readers of roughly 8 to 12.' },
      { name: 'Young Adult', description: 'Fiction for teenage readers.' },
      { name: 'Children’s Non-Fiction', description: 'Factual and educational books for children.' },
      { name: 'Children’s Poetry & Rhymes', description: 'Poems, rhymes and verse for children.' },
    ],
  },
  {
    slug: 'translation-and-languages',
    title: 'Translation & Languages',
    blurb: 'Books that cross from one language to another, and books beyond English.',
    categories: [
      { name: 'Translated Literature', description: 'Translated works of fiction, non-fiction or poetry.' },
      { name: 'Urdu Literature', description: 'Fiction, non-fiction or poetry written in Urdu.' },
      { name: 'Regional Language Books', description: 'Books written in a regional or national language other than English or Urdu.' },
    ],
  },
  {
    slug: 'special-awards',
    title: 'Special Awards',
    blurb: 'Recognition for the people and the craft behind the book.',
    categories: [
      { name: 'Debut Author', description: 'An author’s first published book, in any genre.' },
      { name: 'Self-Published Book', description: 'A book published by its own author.' },
      { name: 'Small Press Book', description: 'A book from an independent or small press.' },
      { name: 'University Press Book', description: 'A book from a university press.' },
      { name: 'Book Series', description: 'Two or more published books that form a series.' },
      { name: 'Cover Design', description: 'The design of a book’s cover or jacket.' },
      { name: 'Illustration', description: 'Illustrated books, judged on the artwork.' },
    ],
  },
  {
    slug: 'muslim-book-awards',
    title: 'Muslim Book Awards',
    blurb: 'Books on Islam and Muslim life, from scholarship to stories for children.',
    page: '/muslim-book-awards/',
    categories: [
      { name: 'Qur’anic Studies & Tafsir', description: 'Translations of the meaning of the Qur’an, commentary, and Qur’anic studies.' },
      { name: 'Hadith & Sunnah', description: 'Collections, commentary and studies of the Prophetic tradition.' },
      { name: 'Seerah', description: 'Books on the life of the Prophet Muhammad (peace be upon him).' },
      { name: 'Muslim Biography & Memoir', description: 'Lives of the Companions, scholars, and Muslims past and present.' },
      { name: 'Islamic History & Civilisation', description: 'The history, societies and heritage of the Muslim world.' },
      { name: 'Aqidah & Islamic Thought', description: 'Belief, theology, philosophy and contemporary Islamic thought.' },
      { name: 'Fiqh & Islamic Law', description: 'Jurisprudence, rulings and legal studies.' },
      { name: 'Worship & Devotion', description: 'Guides to prayer, fasting, Hajj and Umrah, and collections of du’a and dhikr.' },
      { name: 'Spirituality & Character', description: 'Purification of the heart and personal development grounded in Islamic teaching.' },
      { name: 'Introducing Islam', description: 'Introductions to Islam for new Muslims and general readers.' },
      { name: 'Muslim Family & Marriage', description: 'Marriage, parenting and family life in the light of Islamic teaching.' },
      { name: 'Islamic Finance & Economics', description: 'Islamic banking, finance, trade and economic thought.' },
      { name: 'Muslim Women’s Voices', description: 'Books by or about Muslim women.' },
      { name: 'Muslim Fiction', description: 'Novels and stories that reflect Muslim life, faith and experience.' },
      { name: 'Islamic Poetry', description: 'Devotional and reflective verse, including hamd and naat.' },
      { name: 'Islamic Children’s Books', description: 'Stories and picture books that introduce children to faith and good character.' },
      { name: 'Muslim Young Adult', description: 'Fiction and non-fiction written for Muslim teenagers.' },
      { name: 'Islamic Education & Curriculum', description: 'Textbooks and learning resources for schools, madrasas and home study.' },
      { name: 'Islamic Art & Calligraphy', description: 'Books on calligraphy, architecture and the arts of the Muslim world.' },
      { name: 'Translated Islamic Works', description: 'Classical or contemporary Islamic works translated from one language into another.' },
    ],
  },
];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

let position = 0;

export const categoryGroups: CategoryGroup[] = groupsInput.map((group) => ({
  ...group,
  categories: group.categories.map((category) => {
    position += 1;
    return {
      ...category,
      slug: slugify(category.name),
      number: String(position).padStart(2, '0'),
      group: group.title,
    };
  }),
}));

export const categories: Category[] = categoryGroups.flatMap((group) => group.categories);

/** Groups without a page of their own. */
export const generalGroups = categoryGroups.filter((group) => !group.page);

export const muslimBookAwards = categoryGroups.find((group) => group.slug === 'muslim-book-awards')!;

// The submission form identifies categories by name, so names must be unique.
const names = categories.map((category) => category.name);
const duplicate = names.find((name, index) => names.indexOf(name) !== index);
if (duplicate) throw new Error(`Duplicate category name: ${duplicate}`);

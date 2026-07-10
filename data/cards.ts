import type { Language } from '@/i18n';

import { habitsBook } from '@/data/books/habits';
import { healthBook } from '@/data/books/health';
import { leadershipBook } from '@/data/books/leadership';
import { moneyBook } from '@/data/books/money';
import { philosophyBook } from '@/data/books/philosophy';

export const TOPICS = ['habits', 'money', 'leadership', 'philosophy', 'health'] as const;
export type Topic = (typeof TOPICS)[number];

export type LocalizedText = Record<Language, string>;

export interface Idea {
  id: string;
  /** 100–280 chars per language. */
  body: LocalizedText;
  /** "admin" = curated by editors, "ai" = drafted by the AI pipeline (hybrid pipeline comes later). */
  contentSource: 'admin' | 'ai';
}

export interface Chapter {
  id: string;
  title: LocalizedText;
  /** Index of the generated girih art pattern used as this chapter's image. */
  art: number;
  /** 5–6 main ideas per chapter. */
  ideas: Idea[];
}

export interface Book {
  id: string;
  topic: Topic;
  title: LocalizedText;
  author: LocalizedText;
  medium: 'book';
  description?: LocalizedText;
  /** Empty for "coming soon" titles. */
  chapters: Chapter[];
  comingSoon?: boolean;
}

function stub(
  id: string,
  topic: Topic,
  title: LocalizedText,
  author: LocalizedText,
): Book {
  return { id, topic, title, author, medium: 'book', chapters: [], comingSoon: true };
}

/** Titles shown in the library so book selection is a real choice; content lands with the pipeline. */
const comingSoonBooks: Book[] = [
  stub('power-of-habit', 'habits',
    { uz: 'Odat kuchi', ru: 'Сила привычки', en: 'The Power of Habit' },
    { uz: 'Charlz Dahigg', ru: 'Чарлз Дахигг', en: 'Charles Duhigg' }),
  stub('tiny-habits', 'habits',
    { uz: 'Kichik odatlar', ru: 'Нанопривычки', en: 'Tiny Habits' },
    { uz: 'BiJey Fogg', ru: 'Би Джей Фогг', en: 'BJ Fogg' }),
  stub('rich-dad-poor-dad', 'money',
    { uz: 'Boy ota, kambagʻal ota', ru: 'Богатый папа, бедный папа', en: 'Rich Dad Poor Dad' },
    { uz: 'Robert Kiyosaki', ru: 'Роберт Кийосаки', en: 'Robert Kiyosaki' }),
  stub('your-money-or-your-life', 'money',
    { uz: 'Pulingiz yoki hayotingiz', ru: 'Кошелёк или жизнь', en: 'Your Money or Your Life' },
    { uz: 'Viki Robin', ru: 'Вики Робин', en: 'Vicki Robin' }),
  stub('extreme-ownership', 'leadership',
    { uz: 'Toʻliq masʼuliyat', ru: 'Экстремальная ответственность', en: 'Extreme Ownership' },
    { uz: 'Joko Villink', ru: 'Джоко Виллинк', en: 'Jocko Willink' }),
  stub('how-to-win-friends', 'leadership',
    { uz: 'Doʻst orttirish sanʼati', ru: 'Как завоёвывать друзей', en: 'How to Win Friends and Influence People' },
    { uz: 'Deyl Karnegi', ru: 'Дейл Карнеги', en: 'Dale Carnegie' }),
  stub('on-the-shortness-of-life', 'philosophy',
    { uz: 'Umr qisqaligi haqida', ru: 'О скоротечности жизни', en: 'On the Shortness of Life' },
    { uz: 'Seneka', ru: 'Сенека', en: 'Seneca' }),
  stub('mans-search-for-meaning', 'philosophy',
    { uz: 'Hayot maʼnosini izlab', ru: 'Человек в поисках смысла', en: "Man's Search for Meaning" },
    { uz: 'Viktor Frankl', ru: 'Виктор Франкл', en: 'Viktor Frankl' }),
  stub('spark', 'health',
    { uz: 'Uchqun', ru: 'Зажги себя!', en: 'Spark' },
    { uz: 'Jon Reyti', ru: 'Джон Рейти', en: 'John J. Ratey' }),
  stub('breath', 'health',
    { uz: 'Nafas', ru: 'Дыхание', en: 'Breath' },
    { uz: 'Jeyms Nestor', ru: 'Джеймс Нестор', en: 'James Nestor' }),
];

export const books: Book[] = [
  habitsBook,
  moneyBook,
  leadershipBook,
  philosophyBook,
  healthBook,
  ...comingSoonBooks,
];

/** A flat idea "card": one idea plus where it lives. */
export interface CardRef {
  idea: Idea;
  book: Book;
  chapter: Chapter;
  chapterIndex: number;
  ideaIndex: number;
}

export const cards: CardRef[] = books.flatMap((book) =>
  book.chapters.flatMap((chapter, chapterIndex) =>
    chapter.ideas.map((idea, ideaIndex) => ({ idea, book, chapter, chapterIndex, ideaIndex })),
  ),
);

export function booksByTopic(topic: Topic): Book[] {
  return books.filter((b) => b.topic === topic);
}

export function findBook(id: string): Book | undefined {
  return books.find((b) => b.id === id);
}

export function findCard(ideaId: string): CardRef | undefined {
  return cards.find((c) => c.idea.id === ideaId);
}

export function ideasInBook(book: Book): number {
  return book.chapters.reduce((sum, ch) => sum + ch.ideas.length, 0);
}

export function ideasInTopic(topic: Topic): number {
  return booksByTopic(topic).reduce((sum, b) => sum + ideasInBook(b), 0);
}

/** Deterministic seed count for the upvote counter (no backend yet). */
export function baseUpvotes(ideaId: string): number {
  let h = 0;
  for (let i = 0; i < ideaId.length; i++) h = (h * 31 + ideaId.charCodeAt(i)) >>> 0;
  return 120 + (h % 1700);
}

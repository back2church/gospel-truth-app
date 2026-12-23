// Extra "Questions about faith" entries, based on Siggi's apologetics notes.
// Each language file gives the book names and, per question: [question, short answer, detailed answer].
import type { ApologeticItem } from '../data.ts';

const BOOKS = ['gen', 'deu', 'rom', 'rev', 'luk', '1co', '2pe', 'joh', 'mrk', 'dan', 'php', 'heb', 'mat', 'gal', 'isa', 'lev'] as const;

export interface Questions {
  books: string; // the 16 book names in the order of BOOKS, separated by "|"
  items: [string, string, string][];
}

const META: { id: string; worldview: ApologeticItem['worldview']; refs: [(typeof BOOKS)[number], string][]; thinkers: string[] }[] = [
  { id: 'ath-4', worldview: 'atheism', refs: [['gen', '2:16-17'], ['deu', '30:19'], ['rom', '5:8'], ['rev', '21:4']], thinkers: ['C.S. Lewis', 'Dr. William Lane Craig', 'Timothy Keller'] },
  { id: 'ath-5', worldview: 'atheism', refs: [['luk', '1:1-4'], ['1co', '15:3-8'], ['2pe', '1:16']], thinkers: ['Dr. Gary Habermas', 'F.F. Bruce', 'Lee Strobel'] },
  { id: 'ath-6', worldview: 'atheism', refs: [['gen', '4:17'], ['gen', '5:4'], ['lev', '18:6']], thinkers: ['Dr. John Lennox'] },
  { id: 'jud-3', worldview: 'judaism', refs: [['joh', '8:58-59'], ['mrk', '14:61-64'], ['dan', '7:13-14'], ['mrk', '2:5-10']], thinkers: ['C.S. Lewis', 'Dr. Michael Brown'] },
  { id: 'isl-4', worldview: 'islam', refs: [['joh', '1:1, 14'], ['php', '2:5-11'], ['heb', '4:15']], thinkers: ['Dr. James White', 'St. Augustine'] },
  { id: 'isl-5', worldview: 'islam', refs: [['mat', '24:35'], ['isa', '40:8'], ['gal', '1:8-9']], thinkers: ['Nabeel Qureshi', 'Dr. David Wood', 'Dr. James White'] },
];

export const toItems = ({ books, items }: Questions): ApologeticItem[] => {
  const names = books.split('|');
  return META.map(({ id, worldview, refs, thinkers }, i) => ({
    id,
    worldview,
    question: items[i][0],
    shortAnswer: items[i][1],
    detailedAnswer: items[i][2],
    // \u2066...\u2069 keeps "3-8" in this order in right-to-left languages.
    keyScriptures: refs.map(([book, verses]) => `${names[BOOKS.indexOf(book)]} \u2066${verses}\u2069`),
    recommendedThinkers: thinkers,
  }));
};

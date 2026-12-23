// Short labels for the menu and a few small texts, in every supported language.
// Each label has a name (discover, questions, ...) so the code reads designCopy(code).questions
// instead of a number like [2] that is easy to mix up.
// The menu item "Your next steps" is NOT in this list: it uses nextStepsSection.title of the language (data.ts),
// except where a language has its own entry in `nextStepsMenuLabels` below (Filipino keeps the English words in the menu).
// Filipino menu labels (Discover, Questions, Your next steps, Connect) stay English on purpose (Siggi's decision).
// (The old "Watch" label was removed: there is no "Watch" item in the menu any more.)
export interface DesignCopy {
  discover: string; // menu: Discover
  questions: string; // menu: Questions
  connect: string; // menu: Connect (and the small title above the Connect section)
  welcome: string; // "You are welcome here" above the big welcome title
  showMore: string; // button: Show more
  showLess: string; // button: Show less
}

const labels: Record<string, DesignCopy> = {
  en: { discover: 'Discover', questions: 'Questions', connect: 'Connect', welcome: 'You are welcome here', showMore: 'Show more', showLess: 'Show less' },
  de: { discover: 'Entdecken', questions: 'Fragen', connect: 'Kontakt', welcome: 'Du bist hier willkommen', showMore: 'Mehr anzeigen', showLess: 'Weniger anzeigen' },
  fr: { discover: 'Découvrir', questions: 'Questions', connect: 'Rencontrer', welcome: 'Vous êtes les bienvenus', showMore: 'Voir plus', showLess: 'Voir moins' },
  it: { discover: 'Scopri', questions: 'Domande', connect: 'Incontra', welcome: 'Qui sei benvenuto', showMore: 'Mostra altro', showLess: 'Mostra meno' },
  sq: { discover: 'Zbulo', questions: 'Pyetje', connect: 'Lidhu', welcome: 'Je i mirëpritur këtu', showMore: 'Shfaq më shumë', showLess: 'Shfaq më pak' },
  pt: { discover: 'Descobrir', questions: 'Perguntas', connect: 'Conectar', welcome: 'Você é bem-vindo aqui', showMore: 'Mostrar mais', showLess: 'Mostrar menos' },
  es: { discover: 'Descubrir', questions: 'Preguntas', connect: 'Conectar', welcome: 'Aquí eres bienvenido', showMore: 'Ver más', showLess: 'Ver menos' },
  sr: { discover: 'Otkrij', questions: 'Pitanja', connect: 'Poveži se', welcome: 'Ovde si dobrodošao', showMore: 'Prikaži više', showLess: 'Prikaži manje' },
  ta: { discover: 'கண்டறி', questions: 'கேள்விகள்', connect: 'தொடர்பு', welcome: 'உங்களை வரவேற்கிறோம்', showMore: 'மேலும் காட்டு', showLess: 'குறைவாகக் காட்டு' },
  bg: { discover: 'Открий', questions: 'Въпроси', connect: 'Контакти', welcome: 'Тук си добре дошъл', showMore: 'Покажи още', showLess: 'Покажи по-малко' },
  zh: { discover: '发现', questions: '问题', connect: '联系', welcome: '欢迎你', showMore: '显示更多', showLess: '收起' },
  ja: { discover: '発見', questions: '質問', connect: '交わり', welcome: 'ようこそ', showMore: 'もっと見る', showLess: '閉じる' },
  fa: { discover: 'کشف', questions: 'پرسش‌ها', connect: 'ارتباط', welcome: 'خوش آمدید', showMore: 'بیشتر', showLess: 'کمتر' },
  ps: { discover: 'پلټنه', questions: 'پوښتنې', connect: 'اړیکه', welcome: 'ښه راغلاست', showMore: 'نور وښایاست', showLess: 'لږ وښایاست' },
  fil: { discover: 'Discover', questions: 'Questions', connect: 'Connect', welcome: 'Welcome ka dito', showMore: 'Show more', showLess: 'Show less' },
};
// Labels for one language. Unknown language code: use English.
export const designCopy = (code: string): DesignCopy => labels[code] || labels.en;

// Special menu label for "Your next steps" (top menu, bottom nav and footer link). Only Filipino has one.
const nextStepsMenuLabels: Record<string, string> = {
  fil: 'Your next steps',
};
export const nextStepsMenuLabel = (code: string, sectionTitle: string) => nextStepsMenuLabels[code] || sectionTitle;

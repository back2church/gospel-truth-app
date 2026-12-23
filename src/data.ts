import { ta } from './lang/ta.ts';
import { bg } from './lang/bg.ts';
import { zh } from './lang/zh.ts';
import { ja } from './lang/ja.ts';
import { fa } from './lang/fa.ts';
import { ps } from './lang/ps.ts';
import { toItems } from './questions/index.ts';
import { en as enQuestions } from './questions/en.ts';
import { de as deQuestions } from './questions/de.ts';
import { fr as frQuestions } from './questions/fr.ts';
import { it as itQuestions } from './questions/it.ts';
import { sq as sqQuestions } from './questions/sq.ts';
import { pt as ptQuestions } from './questions/pt.ts';
import { es as esQuestions } from './questions/es.ts';
import { sr as srQuestions } from './questions/sr.ts';
import { fil as filQuestions } from './questions/fil.ts';
import { ta as taQuestions } from './questions/ta.ts';
import { bg as bgQuestions } from './questions/bg.ts';
import { zh as zhQuestions } from './questions/zh.ts';
import { ja as jaQuestions } from './questions/ja.ts';
import { fa as faQuestions } from './questions/fa.ts';
import { ps as psQuestions } from './questions/ps.ts';

export interface ScriptureVerse {
  reference: string;
  text: string;
  notes?: string;
}

// The 7 topics of the videos. The visible name of each topic is in `ui.topics` (per language).
export type VideoTopic = 'goodnews' | 'jesus' | 'science' | 'morality' | 'suffering' | 'religions' | 'bible';

export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  topic: VideoTopic;
  source: string; // YouTube channel name (a name, not translated)
  featured?: boolean; // true = shown on the main page (exactly 3 videos)
  long?: boolean; // true = shows the "Long video" tag
}

export interface ApologeticItem {
  id: string;
  worldview: 'islam' | 'atheism' | 'hinduism' | 'judaism';
  question: string;
  shortAnswer: string;
  detailedAnswer: string;
  keyScriptures: string[];
  recommendedThinkers: string[];
}

export interface ResourceArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  content: string[];
  scriptureReferences: string[];
}

// Small texts used by the buttons, labels and pop-ups. Every language has its own set.
export interface UiText {
  // Videos
  moreVideos: string;
  back: string;
  videoLibrary: string;
  all: string;
  english: string;
  longVideo: string;
  topics: Record<VideoTopic, string>;
  playVideo: string;
  closeVideo: string;
  videoLanguage: string;
  selectLanguage: string;
  badgeVideos: string;
  // Questions (apologetics)
  badgeQuestions: string;
  clear: string;
  expandAll: string;
  collapseAll: string;
  noResults: string;
  christianApologetics: string;
  coreProposition: string;
  defenseHeading: string;
  crossReferences: string;
  thinkers: string;
  copied: string;
  copyAnswer: string;
  copyText: { question: string; summary: string; answer: string; scriptures: string; thinkers: string };
  // Next steps
  badgeNextSteps: string;
  btnPray: string;
  btnRead: string;
  btnConnect: string;
  btnShare: string;
  shareText: string;
  linkCopied: string;
  // Prayer pop-up
  closePrayer: string;
  prayerHeading: string;
  prayerIntro: string;
  prayedBtn: string;
  copy: string;
  copiedShort: string;
  welcomeFamily: string;
  welcomeLuke: string;
  whatNext: string;
  next1: string;
  next2: string;
  next3: string;
  continueExploring: string;
  // Resources page
  readArticle: string;
  closeArticle: string;
  scriptureRefs: string;
  // Connect
  visitWebsite: string;
}

export interface LanguageContent {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  welcome: string; // The cycling text
  nav: {
    home: string;
    gospelScripture: string;
    media: string;
    apologetics: string;
    resources: string;
    churches: string;
    nextSteps: string;
  };
  hero: {
    subtitle: string;
    description: string;
    ctaGospel: string;
    ctaApologetics: string;
  };
  gospelMessage: {
    title: string;
    subtitle: string;
    scene1Intro: string;
    scene2Transition: string;
    scene3ScriptureHeading: string;
    scene4Closing: string;
    scriptureReference: string;
    verses: ScriptureVerse[];
    corePillars: {
      title: string;
      description: string;
    }[];
    faithPrayerTitle: string;
    faithPrayerText: string;
  };
  mediaSection: {
    title: string;
    subtitle: string;
  };
  apologeticsSection: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    categories: {
      all: string;
      atheism: string;
      islam: string;
      hinduism: string;
      judaism: string;
    };
  };
  resourceSection: {
    title: string;
    subtitle: string;
  };
  // "Connect" section: a title and one sentence (the only link is in Connect.tsx)
  churchSection: {
    title: string;
    subtitle: string;
  };
  nextStepsSection: {
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    step4Title: string;
    step4Desc: string;
  };
  ui: UiText;
  videos: VideoItem[];
  apologetics: ApologeticItem[];
  resources: ResourceArticle[];
}

// A language kept in its own file (src/lang): the video titles are listed in the same order as the English videos.
export type TranslatedContent = Omit<LanguageContent, 'videos'> & { videoTitles: string[] };

export const APP_NAME = 'Good News & Truth';

// The only link in the "Connect" section.
export const CONNECT_URL = 'https://churcherlaebt.ch/';

// "Read scriptures" button: opens the Gospel of John, chapter 1, on bible.com (German: bibleserver.com) in the person's language.
// Every link was opened once (see the table in the job report). If a link ever breaks, only change it here.
export const BIBLE_JOHN_1: Record<string, string> = {
  // German = Neues Leben Bibel (NLB), Siggi's decision. NLB is NOT on bible.com (checked: not in the German version list, not found by search),
  // so this is the official NLB reader of ERF Bibleserver (https://www.bibleserver.com/NLB/Johannes1). The page was opened and is John 1 in NLB.
  de: 'https://www.bibleserver.com/NLB/Johannes1', // Neues Leben Bibel (bibleserver.com, not bible.com)
  fr: 'https://www.bible.com/bible/93/JHN.1.LSG', // Louis Segond
  it: 'https://www.bible.com/it/bible/122/JHN.1.NR06', // Nuova Riveduta 2006
  en: 'https://www.bible.com/bible/111/JHN.1.NIV', // NIV
  sq: 'https://www.bible.com/sq/bible/3631/JHN.1.AL', // Bibla Shqip "Së bashku" 2020
  pt: 'https://www.bible.com/pt/bible/212/JHN.1.ARC', // Almeida Revista e Corrigida
  es: 'https://www.bible.com/bible/149/JHN.1.RVR1960', // Reina-Valera 1960
  sr: 'https://www.bible.com/bible/1969/JHN.1.NSPL', // Novi srpski prevod, LATIN script (Siggi's decision, not Cyrillic)
  fil: 'https://www.bible.com/tl/bible/144/JHN.1.MBB05', // Magandang Balita Biblia 2005
  ta: 'https://www.bible.com/bible/339/JHN.1.TAOVBSI', // Tamil O.V.
  bg: 'https://www.bible.com/bible/23/JHN.1.BG1940', // Bulgarian 1940
  zh: 'https://www.bible.com/bible/48/JHN.1.CUNPSS', // Chinese Union Version, simplified
  ja: 'https://www.bible.com/bible/81/JHN.1.JA1955', // Colloquial Japanese 1955
  fa: 'https://www.bible.com/bible/341/JHN.1_1.TDV', // Today's Dari Version
  ps: 'https://www.bible.com/bible/3852/JHN.1_1.APB', // Afghan Pashto Bible 2023
};

// The 15 languages of the app (Romansh was removed on purpose, Siggi's decision 25 Oct 2026):
// German (de), French (fr), Italian (it), English (en),
// Albanian (sq), Portuguese (pt), Spanish (es), Serbian/Croatian (sr), Filipino (fil),
// Tamil (ta), Bulgarian (bg), Chinese (zh), Japanese (ja), Dari (fa), Pashto (ps)
// A saved choice that is not in this list (for example an old 'rm') is ignored: the app then uses the browser language or English.

export const SUPPORTED_LANGUAGES: {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
  welcomeCyclingText: string;
}[] = [
  {
    code: 'de',
    name: 'German',
    nativeName: 'Deutsch',
    flag: '🇨🇭',
    welcomeCyclingText: 'Hallo. Wähle deine Sprache.',
  },
  {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    flag: '🇨🇭',
    welcomeCyclingText: 'Salut. Choisis ta langue.',
  },
  {
    code: 'it',
    name: 'Italian',
    nativeName: 'Italiano',
    flag: '🇨🇭',
    welcomeCyclingText: 'Ciao. Scegli la tua lingua.',
  },
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    welcomeCyclingText: 'Hi there. Choose your language.',
  },
  {
    code: 'sq',
    name: 'Albanian',
    nativeName: 'Shqip',
    flag: '🇦🇱',
    welcomeCyclingText: 'Çkemi. Zgjidh gjuhën tënde.',
  },
  {
    code: 'pt',
    name: 'Portuguese',
    nativeName: 'Português',
    flag: '🇵🇹',
    welcomeCyclingText: 'Olá. Escolha o seu idioma.',
  },
  {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    flag: '🇪🇸',
    welcomeCyclingText: 'Hola. Elige tu idioma.',
  },
  {
    code: 'sr',
    name: 'Serbian / Croatian',
    nativeName: 'Srpski / Hrvatski',
    flag: '🇷🇸',
    welcomeCyclingText: 'Zdravo. Izaberi svoj jezik.',
  },
  {
    code: 'fil',
    name: 'Filipino / Tagalog',
    nativeName: 'Filipino',
    flag: '🇵🇭',
    welcomeCyclingText: 'Kumusta! Piliin ang language mo.',
  },
  {
    code: 'ta',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    flag: '🇱🇰',
    welcomeCyclingText: ta.welcome,
  },
  {
    code: 'bg',
    name: 'Bulgarian',
    nativeName: 'Български',
    flag: '🇧🇬',
    welcomeCyclingText: bg.welcome,
  },
  {
    code: 'zh',
    name: 'Chinese',
    nativeName: '中文',
    flag: '🇨🇳',
    welcomeCyclingText: zh.welcome,
  },
  {
    code: 'ja',
    name: 'Japanese',
    nativeName: '日本語',
    flag: '🇯🇵',
    welcomeCyclingText: ja.welcome,
  },
  {
    code: 'fa',
    name: 'Dari',
    nativeName: 'دری',
    flag: '🇦🇫',
    welcomeCyclingText: fa.welcome,
  },
  {
    code: 'ps',
    name: 'Pashto',
    nativeName: 'پښتو',
    flag: '🇦🇫',
    welcomeCyclingText: ps.welcome,
  },
];

// Complete multilingual translation database (Tamil, Bulgarian, Chinese and Japanese are in src/lang)
export const APP_CONTENT: Record<string, LanguageContent> = {
  // 1. GERMAN
  de: {
    code: 'de',
    name: 'German',
    nativeName: 'Deutsch',
    flag: '🇨🇭',
    welcome: 'Hallo. Wähle deine Sprache.',
    nav: {
      home: 'Startseite',
      gospelScripture: 'Die Gute Nachricht',
      media: 'Videos',
      apologetics: 'Apologetik FAQ',
      resources: 'Ressourcen',
      churches: 'Gemeinden in der Schweiz',
      nextSteps: 'Nächste Schritte',
    },
    hero: {
      subtitle: 'Glaube, Wahrheit und zeitlose Hoffnung',
      description: 'Willkommen. Egal woher du kommst oder welche Sprache du sprichst: Entdecke die rettende Botschaft von Jesus Christus und fundierte Antworten auf die grossen Fragen des Lebens.',
      ctaGospel: 'Gute Nachricht entdecken',
      ctaApologetics: 'Wahrheits-Fragen erkunden',
    },
    // NEEDS PROOFREAD (Lam): the 3 Bible verses (1. Korinther 15,3-5) are the exact Neues Leben Bibel (NLB) text, copied from bibleserver.com; pillar 4 changed to match them (Petrus, zwölf Apostel)
    gospelMessage: {
      title: 'Die Botschaft der Guten Nachricht',
      subtitle: 'Aus der Bibel: 1. Korinther 15, Verse 3 bis 5',
      scene1Intro: 'Hallo und herzlich willkommen. Wir freuen uns, dass du hier bist, um gemeinsam über Glauben und Wahrheit nachzudenken. Egal woher du stammst oder welche Sprache du sprichst: Du bist hier von Herzen willkommen.',
      scene2Transition: 'Nehmen wir uns einen Moment Zeit, um die zentrale Botschaft des Evangeliums zu betrachten, wie sie in der Bibel steht: 1. Korinther, Kapitel 15, Verse 3 bis 5.',
      scene3ScriptureHeading: '1. Korinther 15, 3–5',
      scene4Closing: 'Vielen Dank fürs Lesen und Anschauen. Entdecke gerne weitere Antworten und Ressourcen in dieser App.',
      scriptureReference: '1. Korinther 15,3-5',
      verses: [
        {
          reference: '1. Korinther 15,3',
          text: 'Ich habe euch das weitergegeben, was am wichtigsten ist und was auch mir selbst überliefert wurde – dass Christus für unsere Sünden starb, genau wie es in der Schrift steht.',
        },
        {
          reference: '1. Korinther 15,4',
          text: 'Er wurde begraben und ist am dritten Tag von den Toten auferstanden, wie es in der Schrift steht.',
        },
        {
          reference: '1. Korinther 15,5',
          text: 'Er wurde von Petrus gesehen und dann von den zwölf Aposteln.',
        },
      ],
      corePillars: [
        {
          title: 'Christus starb für unsere Sünden',
          description: 'Jesus nahm die gerechte Strafe für unsere Schuld auf sich, damit wir Vergebung und Frieden mit Gott haben können.',
        },
        {
          title: 'Er wurde begraben',
          description: 'Sein Tod war ein historisches Ereignis, bezeugt von römischen Wachen und Augenzeugen.',
        },
        {
          title: 'Er ist am dritten Tag auferstanden',
          description: 'Der Sieg über den Tod bestätigt, dass Jesus der Sohn Gottes ist und uns ewiges Leben schenkt.',
        },
        {
          title: 'Er erschien den Zeugen',
          description: 'Er wurde von Petrus und den zwölf Aposteln gesehen – die Auferstehung ist durch historische Augenzeugen verbürgt.',
        },
      ],
      faithPrayerTitle: 'Ein Gebet des Glaubens',
      faithPrayerText: '„Herr Jesus, ich erkenne an, dass ich gesündigt habe und Gnade brauche. Ich glaube, dass du für meine Sünden am Kreuz gestorben und auferstanden bist. Bitte vergib mir und tritt als mein Herr und Erlöser in mein Leben. Amen.“',
    },
    // NEEDS PROOFREAD (Lam): one set of media words everywhere: "Videos", "Mehr Videos", "Videobibliothek"
    mediaSection: {
      title: 'Videos',
      subtitle: 'Entdecke das Evangelium, Beweise für die Auferstehung und christliche Philosophie im Videoformat.',
    },
    apologeticsSection: {
      title: 'Apologetik: Wahrheit & Weltanschauungen',
      subtitle: 'Verstand und Glaube im Einklang: Antworten zu Atheismus, Islam, Hinduismus und Judentum aus Sicht renommierter christlicher Denker.',
      searchPlaceholder: 'Frage suchen (z.B. Auferstehung, Koran, Moral, Universum)...',
      categories: {
        all: 'Alle Themen',
        atheism: 'Atheismus & Wissenschaft',
        islam: 'Islam & Bibel',
        hinduism: 'Hinduismus & Karma',
        judaism: 'Judentum & Messias',
      },
    },
    resourceSection: {
      title: 'Glaubensressourcen & Leitfäden',
      subtitle: 'Tiefgehende Artikel und biblische Grundlagen für deinen Glaubensweg.',
    },
    churchSection: {
      title: 'Gemeinden in der Schweiz',
      subtitle: 'Finde eine Gemeinde, in der du andere Gläubige triffst und deine Fragen stellen kannst.',
    },
    nextStepsSection: {
      title: 'Deine nächsten Schritte',
      subtitle: 'Glaube ist ein lebendiger Weg. Hier erfährst du, wie es weitergeht.',
      step1Title: '1. Bete und nimm Jesus an',
      step1Desc: 'Sprich das Übergabegebet im Vertrauen auf Gottes Versprechen.',
      step2Title: '2. Lies das Johannesevangelium',
      step2Desc: 'Beginne mit dem vierten Buch des Neuen Testaments, um Jesus persönlich kennenzulernen.',
      step3Title: '3. Finde eine Gemeinde in deiner Nähe',
      step3Desc: 'Gemeinschaft mit anderen Gläubigen stärkt deinen Glauben und gibt dir ein Zuhause.',
      step4Title: '4. Teile deine Hoffnung',
      step4Desc: 'Erzähle deinen Freunden und deiner Familie von der Liebe Gottes.',
    },
    ui: {
      moreVideos: 'Mehr Videos',
      back: 'Zurück',
      videoLibrary: 'Videobibliothek',
      all: 'Alle',
      english: 'Englisch',
      longVideo: 'Langes Video',
      topics: {
        goodnews: 'Gute Nachricht',
        jesus: 'Jesus',
        science: 'Wissenschaft',
        morality: 'Moral',
        suffering: 'Leid',
        religions: 'Andere Religionen',
        bible: 'Bibel',
      },
      playVideo: 'Video abspielen',
      closeVideo: 'Video schliessen',
      videoLanguage: 'Videosprache',
      selectLanguage: 'Sprache der App auswählen',
      badgeVideos: 'Videobibliothek',
      badgeQuestions: 'Christliche Apologetik & Wahrheit',
      badgeNextSteps: 'Im Glauben unterwegs',
      clear: 'Löschen',
      expandAll: 'Alle aufklappen',
      collapseAll: 'Alle zuklappen',
      noResults: 'Keine Frage passt zu deiner Suche. Versuche ein anderes Thema oder Stichwort.',
      christianApologetics: 'Christliche Apologetik',
      coreProposition: 'Kernaussage:',
      defenseHeading: 'Philosophische und theologische Begründung',
      crossReferences: 'Wichtige Bibelstellen',
      thinkers: 'Empfohlene Denker und Gelehrte',
      copied: 'Kopiert!',
      copyAnswer: 'Ganze Antwort kopieren',
      copyText: {
        question: 'Frage',
        summary: 'Zusammenfassung',
        answer: 'Ausführliche Antwort',
        scriptures: 'Wichtige Bibelstellen',
        thinkers: 'Empfohlene Apologeten',
      },
      btnPray: 'Das Übergabegebet beten',
      btnRead: 'Bibel lesen',
      btnConnect: 'Gemeinde finden',
      btnShare: 'App teilen',
      shareText: 'Entdecke die Gute Nachricht und Antworten auf Glaubensfragen in 15 Sprachen.',
      linkCopied: 'Link in die Zwischenablage kopiert!',
      closePrayer: 'Gebet schliessen',
      prayerHeading: 'Gottes Geschenk der Gnade empfangen',
      prayerIntro: 'Gott kennt dein Herz. Beten heisst nicht, magische Worte zu sprechen, sondern ehrlich umzukehren, zu vertrauen und Jesus als deinen Herrn und Retter aufzunehmen.',
      prayedBtn: 'Ich habe dieses Gebet von ganzem Herzen gebetet',
      copy: 'Kopieren',
      copiedShort: 'Kopiert',
      welcomeFamily: 'Willkommen in der Familie Gottes!',
      welcomeLuke: 'Lukas 15,10 sagt uns, dass im Himmel Freude herrscht über einen Sünder, der umkehrt. Dein Name steht im Buch des Lebens.',
      whatNext: 'So geht es weiter:',
      next1: 'Sprich jeden Tag im Gebet mit Gott, wie mit einem guten Freund.',
      next2: 'Lies das Johannesevangelium, um Jesus kennenzulernen.',
      next3: 'Finde eine bibeltreue Gemeinde in deiner Nähe, um in der Gemeinschaft zu wachsen.',
      continueExploring: 'Weiter entdecken',
      readArticle: 'Artikel lesen',
      closeArticle: 'Artikel schliessen',
      scriptureRefs: 'Querverweise zur Bibel',
      visitWebsite: 'Webseite besuchen',
    },
    videos: [
      {
        id: 'vid-1',
        youtubeId: 'KE6Y_GPxvSc',
        title: 'Die Auferstehung in 2 Minuten erklärt!',
        topic: 'goodnews',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-2',
        youtubeId: 'sSQDov6NNp0',
        title: 'Für wen hielt sich Jesus?',
        topic: 'jesus',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-3',
        youtubeId: 'OxiAikEk2vU',
        title: 'Das moralische Argument',
        topic: 'morality',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-4',
        youtubeId: '4qhQRMhUK1o',
        title: 'Ist Jesus von den Toten auferstanden? – Teil 1: Die Fakten',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-5',
        youtubeId: '6SbJ4p6WiZE',
        title: 'Ist Jesus von den Toten auferstanden? – Teil 2: Die Erklärung',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-6',
        youtubeId: 'RRyq6RwzlEM',
        title: 'Wie kann Jesus der einzige Weg sein?',
        topic: 'religions',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-7',
        youtubeId: '6CulBuMCLg0',
        title: 'Das kosmologische Kalam-Argument – Teil 1: Die wissenschaftliche Begründung',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-8',
        youtubeId: 'EE76nwimuT0',
        title: 'Die Feinabstimmung des Universums',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-9',
        youtubeId: 'k64YJYBUFLM',
        title: 'Leid und das Böse: Das logische Problem',
        topic: 'suffering',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-10',
        youtubeId: '6NIB_n8Y66o',
        title: 'God of Wonders (2008) | Dokumentarfilm | John Whitcomb | Dan Sheedy | Don B. DeYoung',
        topic: 'science',
        source: 'Christian Movies',
        long: true,
      },
      {
        id: 'vid-11',
        youtubeId: '7_CGP-12AE0',
        title: 'Die Geschichte der Bibel: Worum es von Anfang bis Ende geht',
        topic: 'bible',
        source: 'BibleProject',
      },
    ],
    apologetics: [
      {
        id: 'ath-1',
        worldview: 'atheism',
        question: 'Woher wissen wir, dass es Gott gibt? Was ist mit dem Ursprung und der Feinabstimmung des Universums?',
        shortAnswer: 'Das kosmologische Kalam-Argument und die Feinabstimmung des Kosmos zeigen: Unser Universum hatte einen absoluten Anfang und ist mit äusserster mathematischer Präzision eingestellt.',
        detailedAnswer: 'Die moderne Astrophysik bestätigt, dass Zeit, Raum, Materie und Energie mit dem Urknall entstanden sind. Alles, was zu existieren beginnt, hat eine Ursache, die ausserhalb von Raum und Zeit liegt. Dazu kommt: Die grundlegenden Naturkonstanten (die Gravitationskonstante, die starke Kernkraft, die kosmologische Konstante) sind auf 1 zu 10^120 genau eingestellt. Das ist, als würde man ein 2,5 Zentimeter grosses Ziel auf der anderen Seite des beobachtbaren Universums treffen. Der blosse Zufall ist mathematisch nicht haltbar; ein absichtsvoll handelnder kosmischer Geist bleibt die stimmigste wissenschaftliche und philosophische Erklärung.',
        keyScriptures: ['Genesis 1:1', 'Psalm 19:1', 'Romans 1:20'],
        recommendedThinkers: ['Dr. William Lane Craig', 'Dr. John Lennox', 'Dr. Stephen Meyer'],
      },
      {
        id: 'ath-2',
        worldview: 'atheism',
        question: 'Kann es objektive Moral ohne Gott geben?',
        shortAnswer: 'Ohne einen übergeordneten Gesetzgeber sind moralische Werte nur subjektive gesellschaftliche Vorlieben oder evolutionäre Herdeninstinkte.',
        detailedAnswer: 'Wenn der naturalistische Atheismus stimmt, ist Moral nur ein evolutionärer Mechanismus für das Überleben der Gene, und niemand ist objektiv an eine moralische Pflicht gebunden. Und doch erkennt jeder ehrliche Mensch, dass Völkermord, Folter an Unschuldigen oder Unterdrückung wirklich und objektiv böse sind – und nicht bloss gesellschaftlich unbeliebt. Objektive moralische Werte und Pflichten setzen einen absoluten, übergeordneten Massstab des Guten voraus. Der christliche Glaube sieht diesen Massstab im Wesen Gottes (so hat es C.S. Lewis in „Pardon, ich bin Christ“ berühmt gemacht).',
        keyScriptures: ['Romans 2:14-15', 'Micah 6:8', 'Matthew 22:37-40'],
        recommendedThinkers: ['C.S. Lewis', 'Dr. Frank Turek', 'Dr. Paul Copan'],
      },
      {
        id: 'ath-3',
        worldview: 'atheism',
        question: 'Welche geschichtlichen Belege gibt es für die leibliche Auferstehung von Jesus?',
        shortAnswer: 'Kritische Historiker bestätigen die Kernfakten: Jesus starb am Kreuz, das Grab war leer, Skeptiker erlebten eine unerwartete Wende, und die frühe Kirche wuchs in Jerusalem explosionsartig.',
        detailedAnswer: 'Nach dem Ansatz der „minimalen Fakten“, den auch skeptische Historiker anerkennen: (1) Jesus starb durch die römische Kreuzigung, (2) er wurde in einem bekannten Grab bestattet, (3) das Grab wurde von Frauen leer vorgefunden – etwas, das kein Autor des 1. Jahrhunderts erfunden hätte, der einen Mythos schreibt, (4) Skeptiker wie Jakobus (der Bruder von Jesus) und Saulus von Tarsus (der Verfolger) wurden nach der Begegnung mit dem auferstandenen Jesus schlagartig verändert, und (5) die Jünger waren bereit, Folter und Martyrium zu erleiden. Menschen sterben für etwas, das sie irrtümlich für wahr halten, aber niemand stirbt für etwas, das er bewusst erfunden hat.',
        keyScriptures: ['1 Corinthians 15:3-8', 'Luke 24:36-43', 'Acts 2:22-32'],
        recommendedThinkers: ['Dr. Gary Habermas', 'N.T. Wright', 'Lee Strobel'],
      },
      {
        id: 'isl-1',
        worldview: 'islam',
        question: 'Ist Jesus am Kreuz gestorben, oder wurde jemand an seiner Stelle untergeschoben?',
        shortAnswer: 'Einhellige geschichtliche Zeugnisse des 1. Jahrhunderts, medizinische Analysen und römische Militärberichte bestätigen, dass Jesus am Kreuz starb – im Widerspruch zu Sure 4,157, die 600 Jahre später entstand.',
        detailedAnswer: 'Christliche, römische und jüdische Geschichtsschreiber (Tacitus, Josephus, Lukian) sind sich einig: Jesus wurde unter Pontius Pilatus hingerichtet. Römische Henker mussten selbst mit der Hinrichtung rechnen, wenn ein Gefangener überlebte. Sure An-Nisa 4,157 sagt: „Sie haben ihn nicht getötet und nicht gekreuzigt, sondern es erschien ihnen nur so.“ Die Vorstellung, dass Allah die Beobachter täuscht, indem er das Gesicht eines anderen Menschen verändert (oft wird Judas genannt), würde Gott zum Urheber einer weltweiten religiösen Täuschung machen, die 600 Jahre lang andauerte. Der Tod von Jesus war schon Jahrhunderte zuvor in Jesaja 53 vorausgesagt und wurde von Augenzeugen bestätigt, die sahen, wie seine Seite durchbohrt wurde und Blut und Wasser herausflossen.',
        keyScriptures: ['Isaiah 53:5', 'John 19:33-35', 'Philippians 2:8'],
        recommendedThinkers: ['Nabeel Qureshi', 'Dr. David Wood', 'Dr. James White'],
      },
      {
        id: 'isl-2',
        worldview: 'islam',
        question: 'Wie können Christen an die Dreieinigkeit glauben, ohne Vielgötterei (Schirk) zu betreiben?',
        shortAnswer: 'Die Dreieinigkeit lehrt ein Wesen (was Gott ist) in drei Personen (wer Gott ist) – nicht drei getrennte Götter.',
        detailedAnswer: 'Das Christentum ist streng monotheistisch (5. Mose 6,4). Gott ist eins im Wesen und in der Substanz, existiert aber von Ewigkeit her in drei verschiedenen Personen: Vater, Sohn und Heiliger Geist. „Person“ beschreibt das „Wer“, Natur oder Wesen das „Was“. Weil Gott ewig Liebe ist (1. Johannes 4,8), gab es die göttliche Liebe schon vor der Schöpfung zwischen dem Vater und dem Sohn. In Jesus hat Gott keine zweite Gottheit erschaffen; Gott selbst ist in die Menschheitsgeschichte eingetreten, um uns zu retten.',
        keyScriptures: ['Matthew 28:19', '2 Corinthians 13:14', 'John 1:1-3, 14'],
        recommendedThinkers: ['Dr. William Lane Craig', 'St. Augustine', 'Timothy Keller'],
      },
      {
        id: 'isl-3',
        worldview: 'islam',
        question: 'Wurde die Bibel verfälscht (Tahrif)? Wie zuverlässig sind die Handschriften?',
        shortAnswer: 'Wir besitzen über 5800 griechische Handschriften des Neuen Testaments, die nur wenige Jahrzehnte nach den Originalen entstanden sind. Sie stimmen zu 99,5 % im Text überein, und keine Lehre ist dadurch verändert.',
        detailedAnswer: 'Die 1947 entdeckten Schriftrollen vom Toten Meer haben gezeigt, dass der Text des Alten Testaments über eine Zeitspanne von 1000 Jahren unverändert blieb. Beim Neuen Testament bestätigen frühe Papyri (etwa P52, um 125 n. Chr.) und frühe Übersetzungen ins Syrische, Lateinische und Koptische, dass die Evangelien nie umgeschrieben wurden. Sogar der Koran fordert in Sure 5,46-47 und Sure 10,94 die Gläubigen auf, das Evangelium und die Tora zu befragen, die sie im 7. Jahrhundert besassen – ein Beleg dafür, dass die Schriften nicht verloren gegangen waren.',
        keyScriptures: ['Psalm 119:89', 'Isaiah 40:8', '1 Peter 1:24-25'],
        recommendedThinkers: ['Dr. Daniel Wallace', 'F.F. Bruce', 'Dr. Peter J. Williams'],
      },
      {
        id: 'hin-1',
        worldview: 'hinduism',
        question: 'Worin unterscheidet sich die christliche Gute Nachricht von Karma, Reinkarnation und Maya?',
        shortAnswer: 'Karma verlangt endlose Wiedergeburten, um die eigene Schuld zu bezahlen, ohne Gewissheit, je herauszukommen. Das Evangelium schenkt Gnade: Jesus hat die ganze Schuld ein für alle Mal bezahlt.',
        detailedAnswer: 'Im östlichen Denken ist Karma ein unpersönlicher kosmischer Ausgleich, der unzählige Wiedergeburten (Samsara) braucht, um die Folgen früherer Leben abzutragen – ohne Gewissheit der Befreiung (Moksha). Ganz anders lehrt die Bibel: Der Mensch ist nach dem Bild Gottes geschaffen, lebt einmal und steht danach vor dem Gericht (Hebräer 9,27). Gott schenkt in seiner Barmherzigkeit Gnade (unverdiente Zuwendung): Jesus Christus hat unsere Sünden am Kreuz getragen, sodass wir sofortige Vergebung, die Annahme als Kinder Gottes und ewiges Leben als Geschenk erhalten – nicht als verdienten Status.',
        keyScriptures: ['Hebrews 9:27', 'Ephesians 2:8-9', 'Titus 3:5'],
        recommendedThinkers: ['Ravi Zacharias', 'Dr. Vishal Mangalwadi', 'Sadhu Sundar Singh'],
      },
      {
        id: 'hin-2',
        worldview: 'hinduism',
        question: 'Ist Gott eine unpersönliche kosmische Kraft (Brahman) oder ein persönlicher, liebender Vater?',
        shortAnswer: 'Der Schöpfer ist keine gleichgültige Energie, sondern ein persönliches Wesen, das eine Beziehung sucht, unseren Namen kennt und in Jesus in unsere Welt gekommen ist.',
        detailedAnswer: 'Der Pantheismus setzt Gott mit dem Universum gleich („alles ist eins, und alles ist Gott“). Wenn Gott aber alles ist, umfasst er Gutes und Böses, Krebs und Heilung, Grausamkeit und Mitgefühl. Der Gott der Bibel ist erhaben und zugleich persönlich. Er schafft aus Liebe, hat einen Willen, sucht Beziehung und hat sich greifbar offenbart, indem er in Jesus Christus in die Menschheitsgeschichte eintrat, um unsere Tränen abzuwischen.',
        keyScriptures: ['John 17:3', 'Psalm 139:1-4', '1 John 4:9-10'],
        recommendedThinkers: ['Dr. L.T. Jeyachandran', 'C.S. Lewis', 'Francis Schaeffer'],
      },
      {
        id: 'jud-1',
        worldview: 'judaism',
        question: 'Wo wird Jesus in den hebräischen Schriften (Tanach / Altes Testament) offenbart?',
        shortAnswer: 'Über 300 konkrete Prophezeiungen haben sich in Jesus erfüllt, darunter Jesaja 53, Psalm 22, Daniel 9 und Micha 5,2.',
        detailedAnswer: 'Jahrhunderte bevor die römische Kreuzigung erfunden wurde, beschrieb Psalm 22 das Durchbohren von Händen und Füssen und das Verlosen der Kleider. Jesaja 53 beschreibt den leidenden Gottesknecht: „Er wurde um unserer Verbrechen willen durchbohrt, um unserer Schuld willen zerschlagen; die Strafe lag auf ihm, damit wir Frieden hätten, und durch seine Wunden sind wir geheilt.“ Daniel 9,24-26 sagte voraus, dass der Messias kommen und „weggenommen“ würde, bevor der zweite Tempel zerstört würde (das geschah im Jahr 70 n. Chr.). Micha 5,2 nennt Bethlehem Efrata als seinen Geburtsort.',
        keyScriptures: ['Isaiah 53:1-12', 'Psalm 22:1-18', 'Micah 5:2', 'Daniel 9:26'],
        recommendedThinkers: ['Dr. Michael Brown', 'Alfred Edersheim', 'Dr. Mitch Glaser'],
      },
      {
        id: 'jud-2',
        worldview: 'judaism',
        question: 'Warum erfüllt Jesus die Tora, statt sie aufzuheben?',
        shortAnswer: 'Jesus kam als das endgültige Passalamm und als Hoherpriester, erfüllte das Opfersystem und brachte den vorausgesagten neuen Bund.',
        detailedAnswer: 'In Jeremia 31,31-34 verspricht Gott einen neuen Bund (Brit Chadascha) mit dem Haus Israel. Die Tieropfer im Tempel waren Schatten, die auf das einmalige Opfer des Messias hinwiesen. Jesus sagte: „Denkt nicht, dass ich gekommen bin, das Gesetz oder die Propheten aufzuheben; ich bin nicht gekommen aufzuheben, sondern zu erfüllen“ (Matthäus 5,17). In Christus werden Juden und Nichtjuden durch den Glauben zu einer Familie Abrahams vereint.',
        keyScriptures: ['Jeremiah 31:31-34', 'Matthew 5:17', 'Romans 11:17-24'],
        recommendedThinkers: ['Dr. Michael Brown', 'Stan Telchin', 'Jonathan Cahn'],
      },
    ],
    resources: [
      {
        id: 'art-1',
        title: 'Die Gute Nachricht in 4 einfachen Kapiteln: Schöpfung, Sündenfall, Erlösung, Neuschöpfung',
        category: 'Grundlagen',
        readTime: '4 Min. Lesezeit',
        summary: 'Die grosse Geschichte der Menschheit und warum Jesus die Brücke zurück zu Gott ist.',
        content: [
          '1. Schöpfung: Gott hat die Welt liebevoll gestaltet – voller Schönheit, Ordnung und Menschenwürde – und für die Gemeinschaft mit ihm geschaffen.',
          '2. Sündenfall: Die Menschen entschieden sich für Eigenmacht und Auflehnung. Das zerbrach unsere Beziehung zu Gott und brachte geistlichen Tod, Schuld und Zerbrochenheit in die Welt.',
          '3. Erlösung: Wir können uns nicht durch moralische Anstrengung oder religiöse Rituale selbst retten. Darum sandte Gott Jesus Christus, damit er das sündlose Leben lebt, das wir nicht leben konnten, und an unserer Stelle am Kreuz stirbt.',
          '4. Neuschöpfung: Durch die leibliche Auferstehung von Christus wird jedem, der ihm vertraut, vergeben; er wird als Kind Gottes angenommen und mit ewiger Erneuerung beschenkt.',
        ],
        scriptureReferences: ['Genesis 1:27', 'Romans 3:23', 'John 3:16', 'Revelation 21:4'],
      },
      {
        id: 'art-2',
        title: 'Aus Gnade gerettet, nicht durch Werke: Die radikale Gute Nachricht',
        category: 'Theologie',
        readTime: '3 Min. Lesezeit',
        summary: 'Jede Weltreligion sagt den Menschen, was sie TUN müssen; nur das Evangelium verkündet, was schon GETAN ist.',
        content: [
          'Die meisten Weltanschauungen kennen eine Leiter der Leistung: genug meditieren, genug Gesetze halten, genug Rituale vollziehen, um die Gunst Gottes zu verdienen.',
          'Das Christentum ist einzigartig, weil es verkündet: Gott ist die Leiter heruntergestiegen, um die zu retten, die völlig hilflos waren.',
          'So steht es in Epheser 2,8-9: „Denn aus Gnade seid ihr gerettet durch Glauben, und das nicht aus euch selbst: Gottes Gabe ist es, nicht aus Werken, damit niemand sich rühmen kann.“',
          'Gute Taten sind die Frucht der Rettung, nie ihre Wurzel.',
        ],
        scriptureReferences: ['Ephesians 2:8-10', 'Romans 5:8', 'Galatians 2:16'],
      },
      {
        id: 'art-3',
        title: 'Glaubensratgeber für alle, die neu in der Schweiz sind',
        category: 'Gemeinschaft',
        readTime: '5 Min. Lesezeit',
        summary: 'Praktische Tipps, wie du in der Schweiz Gemeinschaft, geistliche Nahrung und ein Zuhause im Glauben findest, wenn du neu im Land bist.',
        content: [
          'Der Umzug in die Schweiz kann einschüchternd wirken: vier Landessprachen, unterschiedliche lokale Regeln und eher private soziale Strukturen.',
          'Christliche Gemeinden in Zürich, Genf, Basel, Bern und im Tessin gehören zu den herzlichsten Anlaufstellen für Neuankömmlinge.',
          'Ob du Deutsch, Französisch, Italienisch, Spanisch, Portugiesisch, Albanisch, Serbisch, Filipino, Tamil, Bulgarisch, Chinesisch, Japanisch, Dari oder Paschtu sprichst: Es gibt eine lebendige örtliche oder internationale Gemeinde, die dich willkommen heisst.',
          'Nutze den Bereich „Kontakt“ in dieser App, um eine Gemeinde in deiner Nähe zu finden und andere Gläubige zu treffen.',
        ],
        scriptureReferences: ['Leviticus 19:34', 'Hebrews 10:24-25', 'Colossians 3:11'],
      },
    ],
  },

  // 2. FRENCH
  fr: {
    code: 'fr',
    name: 'French',
    nativeName: 'Français',
    flag: '🇨🇭',
    welcome: 'Salut. Choisis ta langue.',
    nav: {
      home: 'Accueil',
      gospelScripture: "la Bonne Nouvelle",
      media: 'Vidéos & Médias',
      apologetics: 'Questions de Vérité',
      resources: 'Ressources',
      churches: 'Églises en Suisse',
      nextSteps: 'Prochaines Étapes',
    },
    hero: {
      subtitle: 'Foi, raison et espérance éternelle',
      description: 'Bienvenue. D’où que vous veniez et quelle que soit votre langue : découvrez le message libérateur de Jésus-Christ et des réponses solides aux grandes questions de la vie.',
      ctaGospel: "Découvrir la Bonne Nouvelle",
      ctaApologetics: 'Questions et Réponses',
    },
    gospelMessage: {
      title: "Le cœur de la Bonne Nouvelle",
      subtitle: 'Tiré de la Bible : 1 Corinthiens chapitre 15, versets 3 à 5',
      scene1Intro: 'Bonjour et bienvenue. Nous sommes très heureux que vous soyez ici pour explorer la foi et la vérité ensemble. Peu importe d’où vous venez ou la langue que vous parlez, vous êtes les bienvenus.',
      scene2Transition: 'Prenons un moment pour contempler le message fondamental de l’Évangile, consigné dans la Bible en 1 Corinthiens 15, versets 3 à 5.',
      scene3ScriptureHeading: '1 Corinthiens 15:3–5',
      scene4Closing: 'Merci de votre attention. N’hésitez pas à explorer les ressources et les réponses dans cette application.',
      scriptureReference: '1 Corinthiens 15:3-5',
      verses: [
        {
          reference: '1 Corinthiens 15:3',
          text: 'Je vous ai transmis avant tout ce que j’avais aussi reçu : que Christ est mort pour nos péchés, selon les Écritures ;',
        },
        {
          reference: '1 Corinthiens 15:4',
          text: 'qu’il a été enseveli, et qu’il est ressuscité le troisième jour, selon les Écritures ;',
        },
        {
          reference: '1 Corinthiens 15:5',
          text: 'et qu’il est apparu à Céphas, puis aux douze.',
        },
      ],
      corePillars: [
        {
          title: 'Christ est mort pour nos péchés',
          description: 'Jésus a payé le prix de notre culpabilité afin de rétablir notre relation avec Dieu.',
        },
        {
          title: 'Il a été enseveli',
          description: 'Sa mort est un fait historique réel, attesté par des témoins romains et juifs.',
        },
        {
          title: 'Il est ressuscité le 3ème jour',
          description: 'Sa résurrection corporelle triomphe de la mort et nous assure la vie éternelle.',
        },
        {
          title: 'Il est apparu aux témoins',
          description: 'Apparu à Céphas (Pierre) puis aux Douze, confirmant la réalité historique de sa résurrection.',
        },
      ],
      faithPrayerTitle: 'Prière de Foi et d’Acceptation',
      faithPrayerText: '« Seigneur Jésus, je reconnais que j’ai péché et que j’ai besoin de ta grâce. Je crois que tu es mort pour mes péchés et que tu es ressuscité. Pardonne-moi et entre dans ma vie comme mon Sauveur et Seigneur. Amen. »',
    },
    mediaSection: {
      title: 'Vidéothèque & Enseignements',
      subtitle: 'Vidéos explicatives sur la foi chrétienne, la philosophie et les preuves historiques.',
    },
    apologeticsSection: {
      title: 'Apologétique Chrétienne',
      subtitle: 'Défendre la vérité avec respect et rigueur face à l’Athéisme, l’Islam, l’Hindouisme et le Judaïsme.',
      searchPlaceholder: 'Rechercher une question (ex: Résurrection, Coran, Morale)...',
      categories: {
        all: 'Tous les thèmes',
        atheism: 'Athéisme & Science',
        islam: 'Islam & Bible',
        hinduism: 'Hindouisme & Karma',
        judaism: 'Judaïsme & Messie',
      },
    },
    resourceSection: {
      title: 'Guides & Ressources Bibliques',
      subtitle: 'Des articles clairs pour affermir votre compréhension spirituelle.',
    },
    // machine-quality draft, not checked by native speaker
    churchSection: {
      title: 'Trouver une Église en Suisse',
      subtitle: 'Trouvez une église pour rencontrer d’autres croyants et poser vos questions.',
    },
    nextStepsSection: {
      title: 'Vos Prochaines Étapes',
      subtitle: 'Commencer votre marche vivante avec Jésus-Christ.',
      step1Title: '1. Priez et confiez votre vie à Jésus',
      step1Desc: 'Dieu entend chaque prière sincère du cœur.',
      step2Title: "2. Lisez l'Évangile selon Jean",
      step2Desc: 'Découvrez la vie et les paroles profondes de Jésus.',
      step3Title: '3. Rejoignez une église locale',
      step3Desc: 'Grandissez entouré d’une communauté chaleureuse.',
      step4Title: '4. Partagez votre espérance',
      step4Desc: 'Partagez cette bonne nouvelle avec vos proches.',
    },
    // machine-quality draft, not checked by native speaker
    ui: {
      moreVideos: 'Plus de vidéos',
      back: 'Retour',
      videoLibrary: 'Vidéothèque',
      all: 'Tout',
      english: 'Anglais',
      longVideo: 'Vidéo longue',
      topics: {
        goodnews: 'Bonne Nouvelle',
        jesus: 'Jésus',
        science: 'Science',
        morality: 'Morale',
        suffering: 'Souffrance',
        religions: 'Autres religions',
        bible: 'Bible',
      },
      playVideo: 'Lire la vidéo',
      closeVideo: 'Fermer la vidéo',
      videoLanguage: 'Langue de la vidéo',
      selectLanguage: 'Choisir la langue de l’application',
      badgeVideos: 'Galerie vidéo',
      badgeQuestions: 'Apologétique chrétienne et vérité',
      badgeNextSteps: 'Avancer dans la foi',
      clear: 'Effacer',
      expandAll: 'Tout déplier',
      collapseAll: 'Tout replier',
      noResults: 'Aucune question ne correspond à votre recherche. Essayez un autre thème ou un autre mot-clé.',
      christianApologetics: 'Apologétique chrétienne',
      coreProposition: 'Idée centrale :',
      defenseHeading: 'Défense philosophique et théologique',
      crossReferences: 'Passages bibliques clés',
      thinkers: 'Penseurs et érudits recommandés',
      copied: 'Copié !',
      copyAnswer: 'Copier la réponse complète',
      copyText: {
        question: 'Question',
        summary: 'Résumé',
        answer: 'Réponse détaillée',
        scriptures: 'Passages bibliques clés',
        thinkers: 'Apologètes recommandés',
      },
      btnPray: 'Faire la prière d’acceptation',
      btnRead: 'Lire les Écritures',
      btnConnect: 'Trouver une église',
      btnShare: 'Partager cette application',
      shareText: 'Découvrez la Bonne Nouvelle et des réponses aux questions de foi en 15 langues.',
      linkCopied: 'Lien copié dans le presse-papiers !',
      closePrayer: 'Fermer la prière',
      prayerHeading: 'Recevoir le don gratuit de la grâce de Dieu',
      prayerIntro: 'Dieu connaît votre cœur. Prier, ce n’est pas prononcer des mots magiques, mais adopter une attitude sincère de repentance et de confiance, et recevoir Jésus comme Seigneur et Sauveur.',
      prayedBtn: 'J’ai fait cette prière de tout mon cœur',
      copy: 'Copier',
      copiedShort: 'Copié',
      welcomeFamily: 'Bienvenue dans la famille de Dieu !',
      welcomeLuke: 'Luc 15.10 nous dit qu’il y a de la joie devant les anges de Dieu pour un seul pécheur qui se repent. Votre nom est écrit dans le livre de vie.',
      whatNext: 'Et maintenant :',
      next1: 'Parlez à Dieu chaque jour dans la prière, comme à un ami proche.',
      next2: 'Lisez l’Évangile selon Jean pour mieux connaître Jésus.',
      next3: 'Trouvez une église locale fidèle à la Bible pour grandir dans la communion fraternelle.',
      continueExploring: 'Continuer à explorer',
      readArticle: 'Lire l’article',
      closeArticle: 'Fermer l’article',
      scriptureRefs: 'Références bibliques',
      visitWebsite: 'Visiter le site',
    },
    // machine-quality draft, not checked by native speaker
    videos: [
      {
        id: 'vid-1',
        youtubeId: 'KE6Y_GPxvSc',
        title: 'La résurrection en 2 minutes !',
        topic: 'goodnews',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-2',
        youtubeId: 'sSQDov6NNp0',
        title: 'Qui Jésus pensait-il être ?',
        topic: 'jesus',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-3',
        youtubeId: 'OxiAikEk2vU',
        title: 'L’argument moral',
        topic: 'morality',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-4',
        youtubeId: '4qhQRMhUK1o',
        title: 'Jésus est-il ressuscité ? – Partie 1 : les faits',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-5',
        youtubeId: '6SbJ4p6WiZE',
        title: 'Jésus est-il ressuscité ? – Partie 2 : l’explication',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-6',
        youtubeId: 'RRyq6RwzlEM',
        title: 'Comment Jésus peut-il être le seul chemin ?',
        topic: 'religions',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-7',
        youtubeId: '6CulBuMCLg0',
        title: 'L’argument cosmologique kalam – Partie 1 : scientifique',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-8',
        youtubeId: 'EE76nwimuT0',
        title: 'Le réglage fin de l’univers',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-9',
        youtubeId: 'k64YJYBUFLM',
        title: 'Souffrance et mal : le problème logique',
        topic: 'suffering',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-10',
        youtubeId: '6NIB_n8Y66o',
        title: 'God of Wonders (2008) | Documentaire | John Whitcomb | Dan Sheedy | Don B. DeYoung',
        topic: 'science',
        source: 'Christian Movies',
        long: true,
      },
      {
        id: 'vid-11',
        youtubeId: '7_CGP-12AE0',
        title: 'L’histoire de la Bible : de quoi parle-t-elle, du début à la fin',
        topic: 'bible',
        source: 'BibleProject',
      },
    ],
    // machine-quality draft, not checked by native speaker
    apologetics: [
      {
        id: 'ath-1',
        worldview: 'atheism',
        question: 'Comment savoir que Dieu existe ? Que dire de l’origine et du réglage fin de l’univers ?',
        shortAnswer: 'L’argument cosmologique kalam et le réglage fin du cosmos montrent que notre univers a eu un commencement absolu et qu’il est calibré avec une précision mathématique extrême.',
        detailedAnswer: 'L’astrophysique moderne confirme que le temps, l’espace, la matière et l’énergie sont apparus lors du Big Bang. Tout ce qui commence à exister a une cause qui dépasse l’espace et le temps. De plus, les constantes fondamentales de la physique (la constante gravitationnelle, la force nucléaire forte, la constante cosmologique) sont réglées à 1 sur 10^120 près, une précision comparable à celle de toucher une cible de 2,5 cm située de l’autre côté de l’univers observable. Le hasard seul est mathématiquement intenable ; un Esprit cosmique intentionnel reste l’explication scientifique et philosophique la plus cohérente.',
        keyScriptures: ['Genesis 1:1', 'Psalm 19:1', 'Romans 1:20'],
        recommendedThinkers: ['Dr. William Lane Craig', 'Dr. John Lennox', 'Dr. Stephen Meyer'],
      },
      {
        id: 'ath-2',
        worldview: 'atheism',
        question: 'Une morale objective peut-elle exister sans Dieu ?',
        shortAnswer: 'Sans législateur transcendant, les valeurs morales ne sont que des préférences sociales subjectives ou des instincts de troupeau issus de l’évolution.',
        detailedAnswer: 'Si l’athéisme naturaliste est vrai, la morale n’est qu’un mécanisme évolutif au service de la survie génétique, et aucun devoir moral objectif ne lie personne. Pourtant, tout être humain honnête reconnaît que le génocide, la torture d’innocents ou l’oppression sont réellement et objectivement mauvais, et pas seulement mal vus socialement. Des valeurs et des devoirs moraux objectifs supposent une norme absolue et transcendante du bien, que la foi chrétienne identifie au caractère de Dieu (comme l’a formulé C.S. Lewis dans « Les fondements du christianisme »).',
        keyScriptures: ['Romans 2:14-15', 'Micah 6:8', 'Matthew 22:37-40'],
        recommendedThinkers: ['C.S. Lewis', 'Dr. Frank Turek', 'Dr. Paul Copan'],
      },
      {
        id: 'ath-3',
        worldview: 'atheism',
        question: 'Quelles preuves historiques soutiennent la résurrection physique de Jésus ?',
        shortAnswer: 'Les historiens critiques admettent les faits essentiels : Jésus est mort crucifié, le tombeau était vide, des sceptiques ont vécu une conversion inattendue, et l’Église primitive s’est développée avec force à Jérusalem.',
        detailedAnswer: 'Selon l’approche des « faits minimaux » admise même par des historiens sceptiques : (1) Jésus est mort par crucifixion romaine, (2) il a été enseveli dans un tombeau connu, (3) le tombeau a été trouvé vide par des femmes, ce qu’aucun auteur du 1er siècle inventant un mythe n’aurait imaginé, (4) des sceptiques comme Jacques (le frère de Jésus) et Saul de Tarse (le persécuteur) ont été transformés d’un coup après avoir rencontré Jésus ressuscité, et (5) les disciples ont accepté la torture et le martyre. On meurt pour ce que l’on croit vrai par erreur, mais personne ne meurt pour ce qu’il a sciemment inventé.',
        keyScriptures: ['1 Corinthians 15:3-8', 'Luke 24:36-43', 'Acts 2:22-32'],
        recommendedThinkers: ['Dr. Gary Habermas', 'N.T. Wright', 'Lee Strobel'],
      },
      {
        id: 'isl-1',
        worldview: 'islam',
        question: 'Jésus est-il mort sur la croix, ou quelqu’un a-t-il pris sa place ?',
        shortAnswer: 'Les témoignages historiques unanimes du 1er siècle, les analyses médicales et les archives militaires romaines confirment que Jésus est mort sur la croix, contrairement à la sourate 4:157, écrite 600 ans plus tard.',
        detailedAnswer: 'Le consensus des historiens chrétiens, romains et juifs (Tacite, Flavius Josèphe, Lucien) est que Jésus a été exécuté sous Ponce Pilate. Les bourreaux romains risquaient eux-mêmes la mort si un condamné survivait. La sourate An-Nisa 4:157 dit : « Ils ne l’ont pas tué, ils ne l’ont pas crucifié, mais il leur est apparu ainsi. » L’idée qu’Allah aurait trompé les témoins en changeant le visage d’une autre personne (souvent on pense à Judas) ferait de Dieu l’auteur d’une tromperie religieuse mondiale pendant 600 ans. La mort de Jésus avait été annoncée dans Ésaïe 53 des siècles auparavant et confirmée par des témoins oculaires qui ont vu son côté transpercé laisser couler du sang et de l’eau.',
        keyScriptures: ['Isaiah 53:5', 'John 19:33-35', 'Philippians 2:8'],
        recommendedThinkers: ['Nabeel Qureshi', 'Dr. David Wood', 'Dr. James White'],
      },
      {
        id: 'isl-2',
        worldview: 'islam',
        question: 'Comment les chrétiens peuvent-ils croire à la Trinité sans tomber dans le polythéisme (shirk) ?',
        shortAnswer: 'La Trinité enseigne un seul Être (ce qu’est Dieu) en trois Personnes (qui est Dieu), et non trois dieux distincts.',
        detailedAnswer: 'Le christianisme est strictement monothéiste (Deutéronome 6.4). Dieu est un par son essence et sa substance, mais il existe éternellement en trois personnes distinctes : le Père, le Fils et le Saint-Esprit. La personne répond à la question « qui », la nature ou l’être à la question « quoi ». Parce que Dieu est éternellement amour (1 Jean 4.8), l’amour divin existait avant la création entre le Père et le Fils. En Jésus, Dieu n’a pas créé une autre divinité ; Dieu lui-même est entré dans l’histoire humaine pour nous sauver.',
        keyScriptures: ['Matthew 28:19', '2 Corinthians 13:14', 'John 1:1-3, 14'],
        recommendedThinkers: ['Dr. William Lane Craig', 'St. Augustine', 'Timothy Keller'],
      },
      {
        id: 'isl-3',
        worldview: 'islam',
        question: 'La Bible a-t-elle été altérée (tahrif) ? Les manuscrits sont-ils fiables ?',
        shortAnswer: 'Nous possédons plus de 5 800 manuscrits grecs du Nouveau Testament, qui remontent à quelques décennies seulement après les originaux et concordent à 99,5 %, sans qu’aucune doctrine ne soit compromise.',
        detailedAnswer: 'Les manuscrits de la mer Morte, découverts en 1947, ont prouvé que le texte de l’Ancien Testament est resté identique sur plus de 1 000 ans. Pour le Nouveau Testament, les premiers papyrus (comme le P52, vers 125 apr. J.-C.) et les anciennes traductions en syriaque, en latin et en copte confirment que les Évangiles n’ont jamais été réécrits. Même le Coran, dans la sourate 5:46-47 et la sourate 10:94, invite les croyants à consulter l’Évangile et la Torah qu’ils avaient au 7e siècle, ce qui confirme que les Écritures n’avaient pas été perdues.',
        keyScriptures: ['Psalm 119:89', 'Isaiah 40:8', '1 Peter 1:24-25'],
        recommendedThinkers: ['Dr. Daniel Wallace', 'F.F. Bruce', 'Dr. Peter J. Williams'],
      },
      {
        id: 'hin-1',
        worldview: 'hinduism',
        question: 'En quoi l’Évangile chrétien diffère-t-il du karma, de la réincarnation et de maya ?',
        shortAnswer: 'Le karma exige d’innombrables renaissances pour payer sa propre dette, sans certitude d’en sortir ; l’Évangile offre la grâce : Jésus a payé toute la dette une fois pour toutes.',
        detailedAnswer: 'Dans la pensée orientale, le karma est un équilibre cosmique impersonnel qui demande d’innombrables réincarnations (samsara) pour épuiser les conséquences des vies passées, sans garantie de libération (moksha). À l’opposé, la Bible enseigne que l’être humain est créé à l’image de Dieu, qu’il vit une seule fois, puis comparaît devant le jugement (Hébreux 9.27). Dans sa miséricorde, Dieu offre la grâce (une faveur imméritée) : Jésus-Christ a porté nos péchés sur la croix afin que nous recevions le pardon immédiat, l’adoption comme enfants de Dieu et la vie éternelle comme un don gratuit, et non comme un statut gagné.',
        keyScriptures: ['Hebrews 9:27', 'Ephesians 2:8-9', 'Titus 3:5'],
        recommendedThinkers: ['Ravi Zacharias', 'Dr. Vishal Mangalwadi', 'Sadhu Sundar Singh'],
      },
      {
        id: 'hin-2',
        worldview: 'hinduism',
        question: 'Dieu est-il une force cosmique impersonnelle (Brahman) ou un Père personnel et aimant ?',
        shortAnswer: 'Le Créateur n’est pas une énergie indifférente, mais un Être personnel qui cherche la relation, connaît notre nom et est entré dans notre monde en Jésus.',
        detailedAnswer: 'Le panthéisme identifie Dieu à l’univers (« tout est un, et tout est dieu »). Mais si Dieu est tout, alors Dieu englobe le bien et le mal, le cancer et la guérison, la cruauté et la compassion. Le Dieu de la Bible est transcendant et personnel. Il crée par amour, il a une volonté, il désire la relation, et il s’est révélé de façon concrète en entrant dans l’histoire humaine en Jésus-Christ pour essuyer nos larmes.',
        keyScriptures: ['John 17:3', 'Psalm 139:1-4', '1 John 4:9-10'],
        recommendedThinkers: ['Dr. L.T. Jeyachandran', 'C.S. Lewis', 'Francis Schaeffer'],
      },
      {
        id: 'jud-1',
        worldview: 'judaism',
        question: 'Où Jésus est-il révélé dans les Écritures hébraïques (Tanakh / Ancien Testament) ?',
        shortAnswer: 'Plus de 300 prophéties précises se sont accomplies en Jésus, dont Ésaïe 53, Psaume 22, Daniel 9 et Michée 5.2.',
        detailedAnswer: 'Des siècles avant l’invention de la crucifixion romaine, le Psaume 22 décrivait les mains et les pieds transpercés et le tirage au sort des vêtements. Ésaïe 53 décrit le Serviteur souffrant : « Il était blessé pour nos péchés, brisé pour nos iniquités ; le châtiment qui nous donne la paix est tombé sur lui, et c’est par ses meurtrissures que nous sommes guéris. » Daniel 9.24-26 annonçait que le Messie viendrait et serait retranché avant la destruction du second Temple (survenue en 70 apr. J.-C.). Michée 5.2 désignait Bethléem Ephrata comme son lieu de naissance.',
        keyScriptures: ['Isaiah 53:1-12', 'Psalm 22:1-18', 'Micah 5:2', 'Daniel 9:26'],
        recommendedThinkers: ['Dr. Michael Brown', 'Alfred Edersheim', 'Dr. Mitch Glaser'],
      },
      {
        id: 'jud-2',
        worldview: 'judaism',
        question: 'Pourquoi Jésus accomplit-il la Torah au lieu de l’abolir ?',
        shortAnswer: 'Jésus est venu comme l’Agneau pascal et le Souverain Sacrificateur par excellence, accomplissant le système sacrificiel et inaugurant la Nouvelle Alliance annoncée.',
        detailedAnswer: 'Dans Jérémie 31.31-34, Dieu promet une Nouvelle Alliance (Brit Hadasha) avec la maison d’Israël. Les sacrifices d’animaux au Temple étaient des ombres qui annonçaient le sacrifice unique du Messie. Jésus a déclaré : « Ne croyez pas que je sois venu abolir la loi ou les prophètes ; je suis venu non pour abolir, mais pour accomplir » (Matthieu 5.17). En Christ, Juifs et non-Juifs sont réunis par la foi dans une seule famille d’Abraham.',
        keyScriptures: ['Jeremiah 31:31-34', 'Matthew 5:17', 'Romans 11:17-24'],
        recommendedThinkers: ['Dr. Michael Brown', 'Stan Telchin', 'Jonathan Cahn'],
      },
    ],
    // machine-quality draft, not checked by native speaker
    resources: [
      {
        id: 'art-1',
        title: 'La Bonne Nouvelle en 4 chapitres simples : création, chute, rédemption, restauration',
        category: 'Fondements',
        readTime: '4 min de lecture',
        summary: 'La grande histoire de l’humanité et pourquoi Jésus est le pont qui nous ramène à Dieu.',
        content: [
          '1. Création : Dieu a conçu avec amour un monde de beauté, d’ordre et de dignité humaine, créé pour la communion avec lui.',
          '2. Chute : l’humanité a choisi l’autonomie et la révolte, brisant notre relation avec Dieu et faisant entrer dans le monde la mort spirituelle, la culpabilité et la souffrance.',
          '3. Rédemption : incapables de nous sauver par nos efforts moraux ou nos rites religieux, Dieu a envoyé Jésus-Christ vivre la vie sans péché que nous ne pouvions pas vivre, et mourir à notre place sur la croix.',
          '4. Restauration : par la résurrection corporelle de Christ, tous ceux qui placent leur confiance en lui sont pardonnés, adoptés comme enfants de Dieu et promis à un renouvellement éternel.',
        ],
        scriptureReferences: ['Genesis 1:27', 'Romans 3:23', 'John 3:16', 'Revelation 21:4'],
      },
      {
        id: 'art-2',
        title: 'Sauvés par grâce, pas par les œuvres : la Bonne Nouvelle radicale',
        category: 'Théologie',
        readTime: '3 min de lecture',
        summary: 'Chaque religion du monde dit aux humains ce qu’ils doivent FAIRE ; seul l’Évangile annonce ce qui a déjà été FAIT.',
        content: [
          'La plupart des visions du monde proposent une échelle d’œuvres : méditer assez, obéir à assez de lois, accomplir assez de rites pour mériter la faveur divine.',
          'Le christianisme est unique en annonçant que Dieu est descendu de l’échelle pour sauver ceux qui étaient totalement impuissants.',
          'Comme le dit Éphésiens 2.8-9 : « Car c’est par la grâce que vous êtes sauvés, par le moyen de la foi. Et cela ne vient pas de vous, c’est le don de Dieu. Ce n’est point par les œuvres, afin que personne ne se glorifie. »',
          'Les bonnes œuvres sont le fruit du salut, jamais sa racine.',
        ],
        scriptureReferences: ['Ephesians 2:8-10', 'Romans 5:8', 'Galatians 2:16'],
      },
      {
        id: 'art-3',
        title: 'Guide de la foi pour les migrants et les étrangers en Suisse',
        category: 'Communauté',
        readTime: '5 min de lecture',
        summary: 'Des conseils pratiques pour trouver la communion fraternelle, la nourriture spirituelle et une communauté quand on est expatrié ou migrant en Suisse.',
        content: [
          'S’installer en Suisse peut sembler intimidant : quatre langues nationales, des règles locales différentes et des structures sociales plutôt discrètes.',
          'Les communautés chrétiennes de Zurich, Genève, Bâle, Berne et du Tessin comptent parmi les lieux les plus accueillants pour les nouveaux arrivants.',
          'Que vous parliez allemand, français, italien, espagnol, portugais, albanais, serbe, filipino, tamoul, bulgare, chinois, japonais, dari ou pachto, une église locale ou internationale dynamique n’attend que de vous accueillir.',
          'Utilisez la section « Rencontrer » de cette application pour trouver une église près de chez vous et rencontrer d’autres croyants.',
        ],
        scriptureReferences: ['Leviticus 19:34', 'Hebrews 10:24-25', 'Colossians 3:11'],
      },
    ],
  },

  // 3. ITALIAN
  it: {
    code: 'it',
    name: 'Italian',
    nativeName: 'Italiano',
    flag: '🇨🇭',
    welcome: 'Ciao. Scegli la tua lingua.',
    nav: {
      home: 'Home',
      gospelScripture: 'La Buona Notizia',
      media: 'Video & Media',
      apologetics: 'Apologetica',
      resources: 'Risorse',
      churches: 'Chiese in Svizzera',
      nextSteps: 'Prossimi Passi',
    },
    hero: {
      subtitle: 'Fede, verità e speranza senza tempo',
      description: 'Benvenuto. Da qualunque luogo tu provenga e qualunque lingua tu parli: scopri il messaggio del Vangelo e risposte ponderate alle grandi domande.',
      ctaGospel: 'Scopri la Buona Notizia',
      ctaApologetics: 'Esplora le Risposte',
    },
    gospelMessage: {
      title: 'Il cuore della Buona Notizia',
      subtitle: 'Dalla Bibbia: 1 Corinzi capitolo 15, versetti da 3 a 5',
      scene1Intro: 'Ciao e benvenuto. Siamo felici che tu sia qui per esplorare insieme la fede e la verità. Da qualunque parte del mondo tu venga, sei il benvenuto.',
      scene2Transition: 'Prendiamoci un momento per considerare il messaggio centrale del Vangelo, scritto in 1 Corinzi 15, versetti 3-5.',
      scene3ScriptureHeading: '1 Corinzi 15:3–5',
      scene4Closing: 'Grazie per l’attenzione. Sentiti libero di esplorare altre risorse e risposte nell’app.',
      scriptureReference: '1 Corinzi 15:3-5',
      verses: [
        {
          reference: '1 Corinzi 15:3',
          text: 'Poiché vi ho prima di tutto trasmesso quello che anch’io ho ricevuto: che Cristo morì per i nostri peccati, secondo le Scritture;',
        },
        {
          reference: '1 Corinzi 15:4',
          text: 'che fu sepolto e che risuscitò il terzo giorno, secondo le Scritture;',
        },
        {
          reference: '1 Corinzi 15:5',
          text: 'e che apparve a Cefa e poi ai dodici.',
        },
      ],
      corePillars: [
        {
          title: 'Cristo è morto per i nostri peccati',
          description: 'Ha pagato il nostro debito offrendoci piena riconciliazione con Dio.',
        },
        {
          title: 'Fu sepolto',
          description: 'Un fatto storico verificabile, testimoniato da romani e giudei.',
        },
        {
          title: 'È risorto il terzo giorno',
          description: 'La vittoria sulla morte che apre le porte della vita eterna.',
        },
        {
          title: 'Apparve ai testimoni oculari',
          description: 'Apparve a Cefa e poi ai Dodici, confermando la realtà corporea della sua risurrezione.',
        },
      ],
      faithPrayerTitle: 'Preghiera di Fede',
      faithPrayerText: '«Signore Gesù, riconosco di essere un peccatore bisognoso della tua grazia. Credo che sei morto per i miei peccati e risorto. Ti ricevo oggi come mio Salvatore e Signore. Amen.»',
    },
    mediaSection: {
      title: 'Galleria Multimediale',
      subtitle: 'Video sul Vangelo, evidenze della risurrezione e riflessioni teologiche.',
    },
    apologeticsSection: {
      title: 'Apologetica Cristiana',
      subtitle: 'Risposte ragionate a dubbi su Ateismo, Islam, Induismo e Giudaismo.',
      searchPlaceholder: 'Cerca una domanda...',
      categories: {
        all: 'Tutte le tematiche',
        atheism: 'Ateismo & Scienza',
        islam: 'Islam & Bibbia',
        hinduism: 'Induismo & Karma',
        judaism: 'Giudaismo & Messia',
      },
    },
    resourceSection: {
      title: 'Guide e Risorse di Fede',
      subtitle: 'Articoli per approfondire la verità biblica.',
    },
    // machine-quality draft, not checked by native speaker
    churchSection: {
      title: 'Chiese in Svizzera e Ticino',
      subtitle: 'Trova una chiesa per incontrare altri credenti e porre le tue domande.',
    },
    nextStepsSection: {
      title: 'I Tuoi Prossimi Passi',
      subtitle: 'Inizia il tuo cammino spirituale oggi stesso.',
      step1Title: '1. Prega con sincerità',
      step1Desc: 'Parla con Dio come a un Padre che ti ama.',
      step2Title: '2. Leggi il Vangelo di Giovanni',
      step2Desc: 'Scopri chi è veramente Gesù Cristo.',
      step3Title: '3. Frequenta una comunità cristiana',
      step3Desc: 'Cresci insieme ad altri fratelli nella fede.',
      step4Title: '4. Condividi il Vangelo',
      step4Desc: 'Testimonia della speranza che hai trovato.',
    },
    // machine-quality draft, not checked by native speaker
    ui: {
      moreVideos: 'Altri video',
      back: 'Indietro',
      videoLibrary: 'Videoteca',
      all: 'Tutti',
      english: 'Inglese',
      longVideo: 'Video lungo',
      topics: {
        goodnews: 'Buona Notizia',
        jesus: 'Gesù',
        science: 'Scienza',
        morality: 'Morale',
        suffering: 'Sofferenza',
        religions: 'Altre religioni',
        bible: 'Bibbia',
      },
      playVideo: 'Guarda il video',
      closeVideo: 'Chiudi il video',
      videoLanguage: 'Lingua del video',
      selectLanguage: 'Scegli la lingua dell’applicazione',
      badgeVideos: 'Galleria video',
      badgeQuestions: 'Apologetica cristiana e verità',
      badgeNextSteps: 'In cammino nella fede',
      clear: 'Cancella',
      expandAll: 'Espandi tutto',
      collapseAll: 'Comprimi tutto',
      noResults: 'Nessuna domanda corrisponde alla tua ricerca. Prova con un altro tema o un’altra parola chiave.',
      christianApologetics: 'Apologetica cristiana',
      coreProposition: 'Tesi centrale:',
      defenseHeading: 'Difesa filosofica e teologica',
      crossReferences: 'Principali riferimenti biblici',
      thinkers: 'Pensatori e studiosi consigliati',
      copied: 'Copiato!',
      copyAnswer: 'Copia la risposta completa',
      copyText: {
        question: 'Domanda',
        summary: 'Riassunto',
        answer: 'Risposta dettagliata',
        scriptures: 'Principali passi biblici',
        thinkers: 'Apologeti consigliati',
      },
      btnPray: 'Recita la preghiera di accettazione',
      btnRead: 'Leggi le Scritture',
      btnConnect: 'Trova una chiesa',
      btnShare: 'Condividi questa app',
      shareText: 'Scopri la Buona Notizia e le risposte alle domande sulla fede in 15 lingue.',
      linkCopied: 'Link copiato negli appunti!',
      closePrayer: 'Chiudi la preghiera',
      prayerHeading: 'Ricevere il dono gratuito della grazia di Dio',
      prayerIntro: 'Dio conosce il tuo cuore. Pregare non significa pronunciare parole magiche, ma avere un atteggiamento sincero di pentimento e di fiducia, accogliendo Gesù come tuo Signore e Salvatore.',
      prayedBtn: 'Ho pregato con tutto il cuore',
      copy: 'Copia',
      copiedShort: 'Copiato',
      welcomeFamily: 'Benvenuto nella famiglia di Dio!',
      welcomeLuke: 'Luca 15,10 ci dice che c’è gioia davanti agli angeli di Dio per un solo peccatore che si ravvede. Il tuo nome è scritto nel Libro della Vita.',
      whatNext: 'Cosa fare adesso:',
      next1: 'Parla con Dio ogni giorno nella preghiera, come con un caro amico.',
      next2: 'Leggi il Vangelo di Giovanni per conoscere Gesù.',
      next3: 'Trova una chiesa locale fedele alla Bibbia per crescere nella comunione.',
      continueExploring: 'Continua a esplorare',
      readArticle: 'Leggi l’articolo',
      closeArticle: 'Chiudi l’articolo',
      scriptureRefs: 'Riferimenti biblici',
      visitWebsite: 'Visita il sito',
    },
    // machine-quality draft, not checked by native speaker
    videos: [
      {
        id: 'vid-1',
        youtubeId: 'KE6Y_GPxvSc',
        title: 'La risurrezione in 2 minuti!',
        topic: 'goodnews',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-2',
        youtubeId: 'sSQDov6NNp0',
        title: 'Chi pensava di essere Gesù?',
        topic: 'jesus',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-3',
        youtubeId: 'OxiAikEk2vU',
        title: 'L’argomento morale',
        topic: 'morality',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-4',
        youtubeId: '4qhQRMhUK1o',
        title: 'Gesù è risorto dai morti? – Parte 1: i fatti',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-5',
        youtubeId: '6SbJ4p6WiZE',
        title: 'Gesù è risorto dai morti? – Parte 2: la spiegazione',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-6',
        youtubeId: 'RRyq6RwzlEM',
        title: 'Come può Gesù essere l’unica via?',
        topic: 'religions',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-7',
        youtubeId: '6CulBuMCLg0',
        title: 'L’argomento cosmologico kalam – Parte 1: scientifico',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-8',
        youtubeId: 'EE76nwimuT0',
        title: 'La sintonia fine dell’universo',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-9',
        youtubeId: 'k64YJYBUFLM',
        title: 'Sofferenza e male: il problema logico',
        topic: 'suffering',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-10',
        youtubeId: '6NIB_n8Y66o',
        title: 'God of Wonders (2008) | Documentario | John Whitcomb | Dan Sheedy | Don B. DeYoung',
        topic: 'science',
        source: 'Christian Movies',
        long: true,
      },
      {
        id: 'vid-11',
        youtubeId: '7_CGP-12AE0',
        title: 'La storia della Bibbia: di cosa parla dall’inizio alla fine',
        topic: 'bible',
        source: 'BibleProject',
      },
    ],
    // machine-quality draft, not checked by native speaker
    apologetics: [
      {
        id: 'ath-1',
        worldview: 'atheism',
        question: 'Come sappiamo che Dio esiste? Che dire dell’origine e della sintonia fine dell’universo?',
        shortAnswer: 'L’argomento cosmologico kalam e la sintonia fine del cosmo mostrano che il nostro universo ha avuto un inizio assoluto ed è regolato con una precisione matematica estrema.',
        detailedAnswer: 'L’astrofisica moderna conferma che tempo, spazio, materia ed energia sono nati con il Big Bang. Tutto ciò che comincia a esistere ha una causa che trascende lo spazio e il tempo. Inoltre le costanti fondamentali della fisica (la costante gravitazionale, la forza nucleare forte, la costante cosmologica) sono regolate con una precisione di 1 su 10^120, paragonabile a colpire un bersaglio di 2,5 cm dall’altra parte dell’universo osservabile. Il puro caso è matematicamente insostenibile; una Mente cosmica intenzionale resta la spiegazione scientifica e filosofica più coerente.',
        keyScriptures: ['Genesis 1:1', 'Psalm 19:1', 'Romans 1:20'],
        recommendedThinkers: ['Dr. William Lane Craig', 'Dr. John Lennox', 'Dr. Stephen Meyer'],
      },
      {
        id: 'ath-2',
        worldview: 'atheism',
        question: 'Può esistere una morale oggettiva senza Dio?',
        shortAnswer: 'Senza un Legislatore trascendente, i valori morali sono solo preferenze sociali soggettive o istinti di branco frutto dell’evoluzione.',
        detailedAnswer: 'Se l’ateismo naturalistico è vero, la morale è soltanto un meccanismo evolutivo per la sopravvivenza dei geni, e nessun dovere morale oggettivo vincola qualcuno. Eppure ogni persona onesta riconosce che il genocidio, la tortura degli innocenti o l’oppressione sono davvero, oggettivamente un male, e non soltanto socialmente fuori moda. Valori e doveri morali oggettivi presuppongono uno standard assoluto e trascendente di bene, che la fede cristiana identifica nel carattere di Dio (come ha spiegato C.S. Lewis nel suo libro «Il cristianesimo così com’è»).',
        keyScriptures: ['Romans 2:14-15', 'Micah 6:8', 'Matthew 22:37-40'],
        recommendedThinkers: ['C.S. Lewis', 'Dr. Frank Turek', 'Dr. Paul Copan'],
      },
      {
        id: 'ath-3',
        worldview: 'atheism',
        question: 'Quali prove storiche sostengono la risurrezione fisica di Gesù?',
        shortAnswer: 'Gli storici critici ammettono i fatti essenziali: Gesù morì crocifisso, la tomba era vuota, alcuni scettici ebbero una conversione inattesa e la Chiesa primitiva crebbe rapidamente a Gerusalemme.',
        detailedAnswer: 'Secondo l’approccio dei «fatti minimi», accettato anche da storici scettici: (1) Gesù morì per crocifissione romana, (2) fu sepolto in una tomba nota, (3) la tomba fu trovata vuota da alcune donne, cosa che nessun autore del I secolo che inventasse un mito avrebbe immaginato, (4) scettici come Giacomo (il fratello di Gesù) e Saulo di Tarso (il persecutore) furono trasformati all’improvviso dopo aver incontrato Gesù risorto e (5) i discepoli furono disposti a subire torture e martirio. Si muore per ciò che si crede vero per errore, ma nessuno muore per ciò che sa di aver inventato.',
        keyScriptures: ['1 Corinthians 15:3-8', 'Luke 24:36-43', 'Acts 2:22-32'],
        recommendedThinkers: ['Dr. Gary Habermas', 'N.T. Wright', 'Lee Strobel'],
      },
      {
        id: 'isl-1',
        worldview: 'islam',
        question: 'Gesù è morto sulla croce o qualcuno è stato messo al suo posto?',
        shortAnswer: 'Le testimonianze storiche unanimi del I secolo, le analisi mediche e i registri militari romani confermano che Gesù morì sulla croce, in contrasto con la sura 4,157, scritta 600 anni dopo.',
        detailedAnswer: 'Il consenso degli storici cristiani, romani ed ebrei (Tacito, Giuseppe Flavio, Luciano) è che Gesù fu giustiziato sotto Ponzio Pilato. I carnefici romani rischiavano la propria vita se un condannato sopravviveva. La sura An-Nisa 4,157 dice: «Non l’hanno ucciso e non l’hanno crocifisso, ma così è parso loro.» L’idea che Allah abbia ingannato gli osservatori cambiando il volto di un’altra persona (spesso si pensa a Giuda) farebbe di Dio l’autore di un inganno religioso mondiale durato 600 anni. La morte di Gesù era stata profetizzata in Isaia 53 secoli prima ed è stata confermata da testimoni oculari che videro il suo fianco trafitto e uscirne sangue e acqua.',
        keyScriptures: ['Isaiah 53:5', 'John 19:33-35', 'Philippians 2:8'],
        recommendedThinkers: ['Nabeel Qureshi', 'Dr. David Wood', 'Dr. James White'],
      },
      {
        id: 'isl-2',
        worldview: 'islam',
        question: 'Come possono i cristiani credere nella Trinità senza cadere nel politeismo (shirk)?',
        shortAnswer: 'La Trinità insegna un solo Essere (ciò che Dio è) in tre Persone (chi Dio è), non tre dèi separati.',
        detailedAnswer: 'Il cristianesimo è rigorosamente monoteista (Deuteronomio 6,4). Dio è uno per essenza e sostanza, ma esiste da sempre in tre persone distinte: il Padre, il Figlio e lo Spirito Santo. La persona risponde alla domanda «chi», la natura o l’essere alla domanda «che cosa». Poiché Dio è amore da sempre (1 Giovanni 4,8), l’amore divino esisteva prima della creazione tra il Padre e il Figlio. In Gesù, Dio non ha creato un’altra divinità; è Dio stesso che è entrato nella storia umana per salvarci.',
        keyScriptures: ['Matthew 28:19', '2 Corinthians 13:14', 'John 1:1-3, 14'],
        recommendedThinkers: ['Dr. William Lane Craig', 'St. Augustine', 'Timothy Keller'],
      },
      {
        id: 'isl-3',
        worldview: 'islam',
        question: 'La Bibbia è stata alterata (tahrif)? Quanto sono affidabili i manoscritti?',
        shortAnswer: 'Possediamo oltre 5.800 manoscritti greci del Nuovo Testamento, risalenti a pochi decenni dopo gli originali, con una concordanza testuale del 99,5% e nessuna dottrina compromessa.',
        detailedAnswer: 'I rotoli del Mar Morto, scoperti nel 1947, hanno dimostrato che il testo dell’Antico Testamento è rimasto identico nell’arco di mille anni. Per il Nuovo Testamento, i primi papiri (come il P52, risalente al 125 d.C. circa) e le antiche traduzioni in siriaco, latino e copto confermano che i Vangeli non sono mai stati riscritti. Perfino il Corano, nella sura 5,46-47 e nella sura 10,94, invita i credenti a consultare il Vangelo e la Torah che possedevano nel VII secolo, confermando che le Scritture non erano andate perdute.',
        keyScriptures: ['Psalm 119:89', 'Isaiah 40:8', '1 Peter 1:24-25'],
        recommendedThinkers: ['Dr. Daniel Wallace', 'F.F. Bruce', 'Dr. Peter J. Williams'],
      },
      {
        id: 'hin-1',
        worldview: 'hinduism',
        question: 'In che cosa il Vangelo cristiano è diverso dal karma, dalla reincarnazione e da maya?',
        shortAnswer: 'Il karma richiede innumerevoli rinascite per pagare il proprio debito, senza certezza di uscirne; il Vangelo offre la grazia: Gesù ha pagato l’intero debito una volta per tutte.',
        detailedAnswer: 'Nel pensiero orientale il karma è un equilibrio cosmico impersonale che richiede innumerevoli reincarnazioni (samsara) per esaurire le conseguenze delle vite passate, senza alcuna garanzia di liberazione (moksha). La Bibbia insegna l’opposto: l’essere umano è creato a immagine di Dio, vive una volta sola e poi affronta il giudizio (Ebrei 9,27). Nella sua misericordia Dio offre la grazia (un favore immeritato): Gesù Cristo ha portato i nostri peccati sulla croce, così che riceviamo subito il perdono, l’adozione a figli di Dio e la vita eterna come dono gratuito, non come traguardo guadagnato.',
        keyScriptures: ['Hebrews 9:27', 'Ephesians 2:8-9', 'Titus 3:5'],
        recommendedThinkers: ['Ravi Zacharias', 'Dr. Vishal Mangalwadi', 'Sadhu Sundar Singh'],
      },
      {
        id: 'hin-2',
        worldview: 'hinduism',
        question: 'Dio è una forza cosmica impersonale (Brahman) o un Padre personale e amorevole?',
        shortAnswer: 'Il Creatore non è un’energia indifferente, ma un Essere personale che cerca la relazione, conosce il nostro nome ed è entrato nel nostro mondo in Gesù.',
        detailedAnswer: 'Il panteismo identifica Dio con l’universo («tutto è uno, e tutto è dio»). Ma se Dio è tutto, allora Dio comprende il bene e il male, il cancro e la guarigione, la crudeltà e la compassione. Il Dio della Bibbia è trascendente e personale. Crea per amore, ha una volontà, desidera la relazione e si è rivelato in modo concreto entrando nella storia umana in Gesù Cristo per asciugare le nostre lacrime.',
        keyScriptures: ['John 17:3', 'Psalm 139:1-4', '1 John 4:9-10'],
        recommendedThinkers: ['Dr. L.T. Jeyachandran', 'C.S. Lewis', 'Francis Schaeffer'],
      },
      {
        id: 'jud-1',
        worldview: 'judaism',
        question: 'Dove si rivela Gesù nelle Scritture ebraiche (Tanakh / Antico Testamento)?',
        shortAnswer: 'Oltre 300 profezie precise si sono adempiute in Gesù, tra cui Isaia 53, Salmo 22, Daniele 9 e Michea 5,2.',
        detailedAnswer: 'Secoli prima che fosse inventata la crocifissione romana, il Salmo 22 descriveva le mani e i piedi trafitti e le vesti tirate a sorte. Isaia 53 descrive il Servo sofferente: «Egli è stato trafitto per le nostre colpe, schiacciato per le nostre iniquità; il castigo che ci dà la pace è caduto su di lui, e per le sue ferite noi siamo stati guariti.» Daniele 9,24-26 annunciava che il Messia sarebbe venuto e sarebbe stato «soppresso» prima della distruzione del secondo Tempio (avvenuta nel 70 d.C.). Michea 5,2 indicava Betlemme Efrata come suo luogo di nascita.',
        keyScriptures: ['Isaiah 53:1-12', 'Psalm 22:1-18', 'Micah 5:2', 'Daniel 9:26'],
        recommendedThinkers: ['Dr. Michael Brown', 'Alfred Edersheim', 'Dr. Mitch Glaser'],
      },
      {
        id: 'jud-2',
        worldview: 'judaism',
        question: 'Perché Gesù porta a compimento la Torah invece di abolirla?',
        shortAnswer: 'Gesù è venuto come l’Agnello pasquale e il Sommo Sacerdote definitivo, portando a compimento il sistema dei sacrifici e inaugurando la Nuova Alleanza promessa.',
        detailedAnswer: 'In Geremia 31,31-34 Dio promette una Nuova Alleanza (Brit Chadashah) con la casa d’Israele. I sacrifici di animali nel Tempio erano ombre che indicavano l’unico sacrificio del Messia. Gesù disse: «Non pensate che io sia venuto ad abolire la legge o i profeti; io non sono venuto per abolire, ma per portare a compimento» (Matteo 5,17). In Cristo, ebrei e non ebrei sono uniti mediante la fede in un’unica famiglia di Abramo.',
        keyScriptures: ['Jeremiah 31:31-34', 'Matthew 5:17', 'Romans 11:17-24'],
        recommendedThinkers: ['Dr. Michael Brown', 'Stan Telchin', 'Jonathan Cahn'],
      },
    ],
    // machine-quality draft, not checked by native speaker
    resources: [
      {
        id: 'art-1',
        title: 'La Buona Notizia in 4 semplici capitoli: creazione, caduta, redenzione, restaurazione',
        category: 'Fondamenti',
        readTime: '4 min di lettura',
        summary: 'La grande storia dell’umanità e perché Gesù è il ponte che ci riporta a Dio.',
        content: [
          '1. Creazione: Dio ha progettato con amore un mondo di bellezza, ordine e dignità umana, creato per vivere in comunione con lui.',
          '2. Caduta: l’umanità ha scelto l’autonomia e la ribellione, spezzando il nostro rapporto con Dio e portando nel mondo morte spirituale, colpa e fragilità.',
          '3. Redenzione: incapaci di salvarci con i nostri sforzi morali o con i riti religiosi, Dio ha mandato Gesù Cristo a vivere la vita senza peccato che noi non potevamo vivere e a morire al nostro posto sulla croce.',
          '4. Restaurazione: grazie alla risurrezione corporea di Cristo, chiunque ripone in lui la propria fiducia è perdonato, adottato come figlio di Dio e destinatario di un rinnovamento eterno.',
        ],
        scriptureReferences: ['Genesis 1:27', 'Romans 3:23', 'John 3:16', 'Revelation 21:4'],
      },
      {
        id: 'art-2',
        title: 'Salvati per grazia, non per opere: la Buona Notizia radicale',
        category: 'Teologia',
        readTime: '3 min di lettura',
        summary: 'Ogni religione del mondo dice agli esseri umani che cosa devono FARE; solo il Vangelo annuncia ciò che è già stato FATTO.',
        content: [
          'La maggior parte delle visioni del mondo propone una scala di opere: meditare abbastanza, osservare abbastanza leggi, compiere abbastanza riti per meritare il favore divino.',
          'Il cristianesimo è unico nell’annunciare che Dio è sceso lungo la scala per salvare chi era del tutto incapace di aiutarsi.',
          'Come dice Efesini 2,8-9: «Perché è per grazia che siete stati salvati, mediante la fede; e ciò non viene da voi, è il dono di Dio. Non è in virtù di opere, perché nessuno se ne vanti.»',
          'Le buone opere sono il frutto della salvezza, mai la sua radice.',
        ],
        scriptureReferences: ['Ephesians 2:8-10', 'Romans 5:8', 'Galatians 2:16'],
      },
      {
        id: 'art-3',
        title: 'Guida alla fede per migranti e stranieri in Svizzera',
        category: 'Comunità',
        readTime: '5 min di lettura',
        summary: 'Consigli pratici per trovare comunione, nutrimento spirituale e comunità come espatriato o migrante in Svizzera.',
        content: [
          'Trasferirsi in Svizzera può sembrare intimidatorio: quattro lingue nazionali, regole locali diverse e strutture sociali piuttosto riservate.',
          'Le comunità cristiane di Zurigo, Ginevra, Basilea, Berna e del Ticino sono tra i luoghi più accoglienti per chi arriva.',
          'Che tu parli tedesco, francese, italiano, spagnolo, portoghese, albanese, serbo, filippino, tamil, bulgaro, cinese, giapponese, dari o pashtu, c’è una chiesa locale o internazionale viva che aspetta di accoglierti.',
          'Usa la sezione «Incontra» di questa app per trovare una chiesa vicino a te e incontrare altri credenti.',
        ],
        scriptureReferences: ['Leviticus 19:34', 'Hebrews 10:24-25', 'Colossians 3:11'],
      },
    ],
  },

  // 4. ENGLISH
  en: {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    flag: '🇬🇧',
    welcome: 'Welcome. Choose your language.',
    nav: {
      home: 'Home',
      gospelScripture: 'Good News',
      media: 'Watch',
      apologetics: 'Questions',
      resources: 'Explore further',
      churches: 'Churches in Switzerland',
      nextSteps: 'Next Steps',
    },
    hero: {
      subtitle: 'Discover the hope of Jesus.',
      description: 'Explore the Good News and thoughtful answers to your questions—in your language.',
      ctaGospel: 'Explore the Good News',
      ctaApologetics: 'Browse questions',
    },
    gospelMessage: {
      title: 'The heart of the Good News',
      subtitle: 'From the Bible: 1 Corinthians chapter 15, verses 3 through 5',
      scene1Intro: 'Hi there. Welcome. We are so glad you are here to explore faith and truth together. No matter where you are from or what language you speak, you are welcome here.',
      scene2Transition: 'Let’s take a moment to look at the Good News, found in the Bible, in 1 Corinthians chapter 15, verses 3 through 5.',
      scene3ScriptureHeading: '1 Corinthians 15:3–5',
      scene4Closing: 'Thank you for watching and reading. Feel free to explore more resources and answers throughout the app.',
      scriptureReference: '1 Corinthians 15:3-5',
      verses: [
        {
          reference: '1 Corinthians 15:3',
          text: 'For what I received I passed on to you as of first importance: that Christ died for our sins according to the Scriptures,',
        },
        {
          reference: '1 Corinthians 15:4',
          text: 'that he was buried, that he was raised on the third day according to the Scriptures,',
        },
        {
          reference: '1 Corinthians 15:5',
          text: 'and that he appeared to Cephas, and then to the Twelve.',
        },
      ],
      corePillars: [
        {
          title: 'Christ Died for Our Sins',
          description: 'Jesus paid the full spiritual penalty for our wrongdoing so we could have peace and eternal reconciliation with God.',
        },
        {
          title: 'He Was Buried',
          description: 'His physical death was an indisputable historical event confirmed by Roman soldiers and public burial in a known tomb.',
        },
        {
          title: 'He Rose on the Third Day',
          description: 'The physical resurrection broke the power of death and validates Jesus as the Son of God.',
        },
        {
          title: 'He Appeared to Eyewitnesses',
          description: 'He appeared to Cephas (Peter) and then to the Twelve, providing overwhelming historical eyewitness confirmation of His victory over death.',
        },
      ],
      faithPrayerTitle: 'A Prayer of Faith & Acceptance',
      faithPrayerText: '“Lord Jesus, I acknowledge that I have sinned and need Your forgiveness. I believe You died on the cross for my sins and rose from the dead. I turn from my own ways and invite You into my life to be my Savior and Lord. Thank You for Your free gift of eternal life. Amen.”',
    },
    mediaSection: {
      title: 'Media Gallery & Videos',
      subtitle: 'Short videos to help you explore the Good News and questions of faith.',
    },
    apologeticsSection: {
      title: 'Questions about faith',
      subtitle: 'Explore common questions with thoughtful answers from a Christian perspective.',
      searchPlaceholder: 'Search apologetics questions (e.g. Resurrection, Quran, Morality, Big Bang)...',
      categories: {
        all: 'All Worldviews',
        atheism: 'Atheism & Science',
        islam: 'Islam & The Quran',
        hinduism: 'Hinduism & Karma',
        judaism: 'Judaism & Prophecy',
      },
    },
    resourceSection: {
      title: 'Explore further',
      subtitle: 'Thoughtfully written foundations to help you understand salvation and grow in faith.',
    },
    churchSection: {
      title: 'Find a Church in Switzerland',
      subtitle: 'Find a church to meet other believers and ask your questions.',
    },
    nextStepsSection: {
      title: 'Your Next Steps',
      subtitle: 'Beginning and cultivating a personal walk with God.',
      step1Title: '1. Pray and Accept Christ',
      step1Desc: 'Speak to God directly from your heart, receiving His free gift of grace.',
      step2Title: '2. Read the Gospel of John',
      step2Desc: 'Start with the fourth Gospel in the New Testament to witness who Jesus is.',
      step3Title: '3. Connect with a Local Church',
      step3Desc: 'Fellowship with other believers provides biblical teaching, prayer, and community.',
      step4Title: '4. Share Your Hope',
      step4Desc: 'Tell a friend or family member what God has begun in your life.',
    },
    ui: {
      moreVideos: 'More videos',
      back: 'Back',
      videoLibrary: 'Video library',
      all: 'All',
      english: 'English',
      longVideo: 'Long video',
      topics: {
        goodnews: 'Good News',
        jesus: 'Jesus',
        science: 'Science',
        morality: 'Morality',
        suffering: 'Suffering',
        religions: 'Other religions',
        bible: 'Bible',
      },
      playVideo: 'Play video',
      closeVideo: 'Close video',
      videoLanguage: 'Video language',
      selectLanguage: 'Select application language',
      badgeVideos: 'Video gallery',
      badgeQuestions: 'Christian apologetics & truth',
      badgeNextSteps: 'Walking in faith',
      clear: 'Clear',
      expandAll: 'Expand all',
      collapseAll: 'Collapse all',
      noResults: 'No questions matched your search. Try a different topic or keyword.',
      christianApologetics: 'Christian apologetics',
      coreProposition: 'Core proposition:',
      defenseHeading: 'Philosophical & theological defense',
      crossReferences: 'Key Bible cross-references',
      thinkers: 'Recommended thinkers & scholars',
      copied: 'Copied!',
      copyAnswer: 'Copy full answer',
      copyText: {
        question: 'Question',
        summary: 'Summary',
        answer: 'Detailed answer',
        scriptures: 'Key scriptures',
        thinkers: 'Recommended apologists',
      },
      btnPray: 'Pray the acceptance prayer',
      btnRead: 'Read scriptures',
      btnConnect: 'Find a church',
      btnShare: 'Share this app',
      shareText: 'Explore the Good News and answers to faith questions in 15 languages.',
      linkCopied: 'Link copied to clipboard!',
      closePrayer: 'Close prayer',
      prayerHeading: 'Receiving God\'s free gift of grace',
      prayerIntro: 'God knows your heart. Praying isn\'t about magical words, but an honest attitude of repentance, trust, and receiving Jesus as your Lord and Savior.',
      prayedBtn: 'I prayed this with all my heart',
      copy: 'Copy',
      copiedShort: 'Copied',
      welcomeFamily: 'Welcome to the family of God!',
      welcomeLuke: 'Luke 15:10 tells us that there is joy in the presence of the angels of God over one sinner who repents. Your name is written in the Book of Life.',
      whatNext: 'What to do next:',
      next1: 'Talk to God every day in prayer like a close friend.',
      next2: 'Read the Gospel of John to learn about Jesus.',
      next3: 'Find a Bible-believing local church to grow in fellowship.',
      continueExploring: 'Continue exploring',
      readArticle: 'Read article',
      closeArticle: 'Close article',
      scriptureRefs: 'Scripture cross-references',
      visitWebsite: 'Visit website',
    },
    videos: [
      {
        id: 'vid-1',
        youtubeId: 'KE6Y_GPxvSc',
        title: 'Case for the Resurrection in 2 Minutes!',
        topic: 'goodnews',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-2',
        youtubeId: 'sSQDov6NNp0',
        title: 'Who Did Jesus Think He Was?',
        topic: 'jesus',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-3',
        youtubeId: 'OxiAikEk2vU',
        title: 'The Moral Argument',
        topic: 'morality',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-4',
        youtubeId: '4qhQRMhUK1o',
        title: 'Did Jesus Rise from the Dead? - Part One: The Facts',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-5',
        youtubeId: '6SbJ4p6WiZE',
        title: 'Did Jesus Rise from the Dead? - Part Two: The Explanation',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-6',
        youtubeId: 'RRyq6RwzlEM',
        title: 'How Can Jesus Be the Only Way?',
        topic: 'religions',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-7',
        youtubeId: '6CulBuMCLg0',
        title: 'The Kalam Cosmological Argument - Part 1: Scientific',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-8',
        youtubeId: 'EE76nwimuT0',
        title: 'The Fine-Tuning of the Universe',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-9',
        youtubeId: 'k64YJYBUFLM',
        title: 'Suffering and Evil: The Logical Problem',
        topic: 'suffering',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-10',
        youtubeId: '6NIB_n8Y66o',
        title: 'God of Wonders (2008) | Documentary | John Whitcomb | Dan Sheedy | Don B. DeYoung',
        topic: 'science',
        source: 'Christian Movies',
        long: true,
      },
      {
        id: 'vid-11',
        youtubeId: '7_CGP-12AE0',
        title: 'The Story of the Bible: What It\'s About From Beginning to End',
        topic: 'bible',
        source: 'BibleProject',
      },
    ],
    apologetics: [
      {
        id: 'ath-1',
        worldview: 'atheism',
        question: 'How do we know God exists? What about the Origin and Fine-Tuning of the Universe?',
        shortAnswer: 'The Kalam Cosmological Argument and cosmic fine-tuning show that our universe had an absolute beginning and is calibrated to extreme mathematical precision.',
        detailedAnswer: 'Modern astrophysics confirms that time, space, matter, and energy came into existence at the Big Bang. Whatever begins to exist must have a cause transcendent to space and time. Furthermore, the fundamental physical constants of physics (the gravitational constant, strong nuclear force, cosmological constant) are calibrated to 1 part in 10^120—a precision analogous to hitting a 1-inch target on the opposite side of the observable universe. Random chance is mathematically untenable; an intentional Cosmic Mind remains the most coherent scientific and philosophical explanation.',
        keyScriptures: ['Genesis 1:1', 'Psalm 19:1', 'Romans 1:20'],
        recommendedThinkers: ['Dr. William Lane Craig', 'Dr. John Lennox', 'Dr. Stephen Meyer'],
      },
      {
        id: 'ath-2',
        worldview: 'atheism',
        question: 'Can objective morality exist without God?',
        shortAnswer: 'Without a transcendent Lawgiver, moral values are merely subjective social preferences or evolutionary herd instincts.',
        detailedAnswer: 'If naturalistic atheism is true, morality is merely an evolutionary mechanism for genetic survival, with no objective moral duty binding anyone. Yet, every honest human recognizes that acts like genocide, torture of innocents, or oppression are truly, objectively evil—not just socially unfashionable. Objective moral values and duties presuppose an absolute transcendent standard of goodness, which Christian theism identifies as the character of God (as C.S. Lewis famously articulated in Mere Christianity).',
        keyScriptures: ['Romans 2:14-15', 'Micah 6:8', 'Matthew 22:37-40'],
        recommendedThinkers: ['C.S. Lewis', 'Dr. Frank Turek', 'Dr. Paul Copan'],
      },
      {
        id: 'ath-3',
        worldview: 'atheism',
        question: 'What historical evidence supports the physical resurrection of Jesus?',
        shortAnswer: 'Historical critical scholars affirm core facts: Jesus died by crucifixion, the tomb was empty, skeptics had unexpected conversion experiences, and the early Church exploded in Jerusalem.',
        detailedAnswer: 'Using the Minimal Facts approach accepted by skeptical historians: (1) Jesus died by Roman crucifixion, (2) He was buried in a known tomb, (3) The tomb was found empty by female witnesses—which no 1st-century author fabricating a myth would invent, (4) Skeptics like James (Jesus\' brother) and Saul of Tarsus (the persecutor) were instantly transformed after encountering the risen Jesus, and (5) The disciples were willing to suffer torture and martyrdom. People will die for what they mistakenly believe is true, but no one dies for what they knowingly fabricated.',
        keyScriptures: ['1 Corinthians 15:3-8', 'Luke 24:36-43', 'Acts 2:22-32'],
        recommendedThinkers: ['Dr. Gary Habermas', 'N.T. Wright', 'Lee Strobel'],
      },
      {
        id: 'isl-1',
        worldview: 'islam',
        question: 'Did Jesus die on the cross, or was someone substituted in his place?',
        shortAnswer: 'Unanimous 1st-century historical evidence, medical analysis, and Roman military records confirm Jesus died on the cross, contradicting Surah 4:157 written 600 years later.',
        detailedAnswer: 'The historical consensus across Christian, Roman, and Jewish historians (Tacitus, Josephus, Lucian) is that Jesus was executed under Pontius Pilate. Roman executioners faced execution themselves if a prisoner survived. Surah An-Nisa 4:157 states "they killed him not, nor crucified him, but it appeared so unto them." The idea of Allah deceiving observers by changing another person’s face (often thought to be Judas) makes God the author of a global religious deception for 600 years. Jesus\' death was prophesied in Isaiah 53 centuries before and confirmed by eyewitnesses who saw His side pierced with blood and water.',
        keyScriptures: ['Isaiah 53:5', 'John 19:33-35', 'Philippians 2:8'],
        recommendedThinkers: ['Nabeel Qureshi', 'Dr. David Wood', 'Dr. James White'],
      },
      {
        id: 'isl-2',
        worldview: 'islam',
        question: 'How can Christians believe in the Trinity without committing polytheism (Shirk)?',
        shortAnswer: 'The Trinity teaches One Being (What God is) in Three Persons (Who God is), not three separate gods.',
        detailedAnswer: 'Christianity is strictly monotheistic (Deuteronomy 6:4). God is one in essence and substance, but eternally exists in three distinct persons: the Father, the Son, and the Holy Spirit. Personhood describes "who", while nature or being describes "what". Because God is eternally love (1 John 4:8), divine love existed before creation between the Father and the Son. In Jesus, God did not create another deity; God Himself stepped into human history to rescue us.',
        keyScriptures: ['Matthew 28:19', '2 Corinthians 13:14', 'John 1:1-3, 14'],
        recommendedThinkers: ['Dr. William Lane Craig', 'St. Augustine', 'Timothy Keller'],
      },
      {
        id: 'isl-3',
        worldview: 'islam',
        question: 'Has the Bible been altered (Tahrif)? How reliable are the manuscripts?',
        shortAnswer: 'We possess over 5,800 Greek New Testament manuscripts dating to within decades of the originals, showing 99.5% textual consistency with zero doctrine compromised.',
        detailedAnswer: 'The Dead Sea Scrolls discovered in 1947 proved that the Old Testament text remained identical over a 1,000-year gap. For the New Testament, early papyri (such as P52 dating to ~125 AD) and early translations into Syriac, Latin, and Coptic confirm that the Gospels were never rewritten. Even the Quran in Surah 5:46-47 and Surah 10:94 tells believers to consult the Gospel and Torah in their possession in the 7th century, confirming the Scriptures had not been lost.',
        keyScriptures: ['Psalm 119:89', 'Isaiah 40:8', '1 Peter 1:24-25'],
        recommendedThinkers: ['Dr. Daniel Wallace', 'F.F. Bruce', 'Dr. Peter J. Williams'],
      },
      {
        id: 'hin-1',
        worldview: 'hinduism',
        question: 'How does the Christian Gospel differ from Karma, Reincarnation, and Maya?',
        shortAnswer: 'Karma requires endless rebirths to pay one’s own debt with no certainty of escape; the Gospel provides Grace where Jesus paid the entire debt once for all.',
        detailedAnswer: 'In Eastern thought, Karma is an impersonal cosmic balance requiring countless reincarnations (Samsara) to exhaust the consequences of past lives, offering no assurance of liberation (Moksha). In dramatic contrast, the Bible teaches that humans are made in the image of God and will live once, then face judgment (Hebrews 9:27). God in His mercy provides Grace (unmerited favor): Jesus Christ bore our sins on the cross so that we receive immediate forgiveness, adoption as children of God, and eternal life as a free gift, not an earned status.',
        keyScriptures: ['Hebrews 9:27', 'Ephesians 2:8-9', 'Titus 3:5'],
        recommendedThinkers: ['Ravi Zacharias', 'Dr. Vishal Mangalwadi', 'Sadhu Sundar Singh'],
      },
      {
        id: 'hin-2',
        worldview: 'hinduism',
        question: 'Is God an impersonal cosmic force (Brahman) or a Personal Loving Father?',
        shortAnswer: 'The Creator is not an indifferent energy, but a personal, relational Being who knows our name and entered our world in Jesus.',
        detailedAnswer: 'Pantheism identifies God with the universe ("all is one, and all is god"). But if God is everything, then God encompasses both good and evil, cancer and healing, cruelty and compassion. The God of the Bible is transcendent and personal. He creates out of love, possesses will, desires relationship, and revealed Himself tangibly by entering human history in Jesus Christ to wipe away our tears.',
        keyScriptures: ['John 17:3', 'Psalm 139:1-4', '1 John 4:9-10'],
        recommendedThinkers: ['Dr. L.T. Jeyachandran', 'C.S. Lewis', 'Francis Schaeffer'],
      },
      {
        id: 'jud-1',
        worldview: 'judaism',
        question: 'Where is Jesus revealed in the Hebrew Scriptures (Tanakh / Old Testament)?',
        shortAnswer: 'Over 300 specific prophecies were fulfilled in Jesus, including Isaiah 53, Psalm 22, Daniel 9, and Micah 5:2.',
        detailedAnswer: 'Centuries before Roman crucifixion was invented, Psalm 22 described the piercing of hands and feet and the casting of lots for garments. Isaiah 53 describes the Suffering Servant: "He was pierced for our transgressions, crushed for our iniquities; the punishment that brought us peace was on him, and by his wounds we are healed." Daniel 9:24-26 predicted the Messiah would arrive and be cut off before the destruction of the Second Temple (which occurred in 70 AD). Micah 5:2 named Bethlehem Ephrathah as His birthplace.',
        keyScriptures: ['Isaiah 53:1-12', 'Psalm 22:1-18', 'Micah 5:2', 'Daniel 9:26'],
        recommendedThinkers: ['Dr. Michael Brown', 'Alfred Edersheim', 'Dr. Mitch Glaser'],
      },
      {
        id: 'jud-2',
        worldview: 'judaism',
        question: 'Why does Jesus fulfill the Torah rather than abolish it?',
        shortAnswer: 'Jesus came as the ultimate Passover Lamb and High Priest, fulfilling the sacrificial system and inaugurating the prophesied New Covenant.',
        detailedAnswer: 'In Jeremiah 31:31-34, God promised a New Covenant (Brit Chadashah) with the house of Israel. The animal sacrifices in the Temple were shadows pointing toward the once-for-all sacrifice of the Messiah. Jesus declared: "Do not think that I have come to abolish the Law or the Prophets; I have not come to abolish them but to fulfill them" (Matthew 5:17). In Christ, both Jews and Gentiles are united in one family of Abraham through faith.',
        keyScriptures: ['Jeremiah 31:31-34', 'Matthew 5:17', 'Romans 11:17-24'],
        recommendedThinkers: ['Dr. Michael Brown', 'Stan Telchin', 'Jonathan Cahn'],
      },
    ],
    resources: [
      {
        id: 'art-1',
        title: 'The Good News in 4 Simple Chapters: Creation, Fall, Redemption, Restoration',
        category: 'Foundations',
        readTime: '4 min read',
        summary: 'The overarching meta-narrative of human history and why Jesus is the bridge back to God.',
        content: [
          '1. Creation: God lovingly designed a world of beauty, order, and human dignity, created for fellowship with Him.',
          '2. Fall: Humanity chose autonomy and rebellion, fracturing our relationship with God and unleashing spiritual death, guilt, and brokenness into the world.',
          '3. Redemption: Unable to save ourselves by moral efforts or religious rituals, God sent Jesus Christ to live the sinless life we could not, and die in our place on the cross.',
          '4. Restoration: Through Christ’s bodily resurrection, everyone who places their trust in Him is forgiven, adopted as a child of God, and promised eternal renewal.',
        ],
        scriptureReferences: ['Genesis 1:27', 'Romans 3:23', 'John 3:16', 'Revelation 21:4'],
      },
      {
        id: 'art-2',
        title: 'Saved by Grace, Not by Works: The Radical Good News',
        category: 'Theology',
        readTime: '3 min read',
        summary: 'Every world religion tells humanity what they must DO; only the Gospel announces what has already been DONE.',
        content: [
          'Most worldviews present a ladder of works: meditate enough, obey enough laws, perform enough rituals to earn divine favor.',
          'Christianity stands alone in announcing that God descended the ladder to rescue those who were completely helpless.',
          'As Ephesians 2:8-9 states: "For by grace you have been saved through faith. And this is not your own doing; it is the gift of God, not a result of works, so that no one may boast."',
          'Good works are the fruit of salvation, never the root.',
        ],
        scriptureReferences: ['Ephesians 2:8-10', 'Romans 5:8', 'Galatians 2:16'],
      },
      {
        id: 'art-3',
        title: 'Swiss Migrant & Foreigner Faith Guide',
        category: 'Community',
        readTime: '5 min read',
        summary: 'Practical tips on finding fellowship, spiritual nourishment, and community as an expat or migrant in Switzerland.',
        content: [
          'Moving to Switzerland can feel intimidating: four national languages, different local rules, and private social structures.',
          'Christian communities across Zurich, Geneva, Basel, Bern, and Ticino are among the most welcoming hubs for newcomers.',
          'Whether you speak German, French, Italian, Spanish, Portuguese, Albanian, Serbian, Filipino, Tamil, Bulgarian, Chinese, Japanese, Dari, or Pashto, there is a thriving local or international church waiting to welcome you.',
          'Use the Connect section of this app to find a church near you and meet other believers.',
        ],
        scriptureReferences: ['Leviticus 19:34', 'Hebrews 10:24-25', 'Colossians 3:11'],
      },
    ],
  },

  // 5. ALBANIAN
  sq: {
    code: 'sq',
    name: 'Albanian',
    nativeName: 'Shqip',
    flag: '🇦🇱',
    welcome: 'Çkemi. Zgjidh gjuhën tënde.',
    nav: {
      home: 'Kreu',
      gospelScripture: 'Lajmi i Mirë',
      media: 'Video & Media',
      apologetics: 'Përgjigje mbi të Vërtetën',
      resources: 'Burime Besimi',
      churches: 'Kishat në Zvicër',
      nextSteps: 'Hapat e Radhës',
    },
    hero: {
      subtitle: 'Besimi, arsyeja dhe shpresa e përjetshme',
      description: 'Mirë se vini. Pa marrë parasysh se nga vini apo çfarë gjuhe flisni: zbuloni mesazhin e Ungjillit të Jezu Krishtit dhe përgjigje të qarta për pyetjet e thella të jetës.',
      ctaGospel: 'Zbulo Lajmin e Mirë',
      ctaApologetics: 'Eksploro të Vërtetën',
    },
    gospelMessage: {
      title: 'Thelbi i Lajmit të Mirë',
      subtitle: 'Nga Bibla: 1 Korintasve kapitulli 15, vargjet 3 deri në 5',
      scene1Intro: 'Përshëndetje dhe mirë se vini. Jemi shumë të lumtur që jeni këtu për të eksploruar besimin dhe të vërtetën së bashku. Pavarësisht nga vini, jeni të mirëpritur këtu.',
      scene2Transition: 'Le të ndalemi një çast për të parë mesazhin thelbësor të Ungjillit, siç gjendet në Bibël, te 1 Korintasve 15:3–5.',
      scene3ScriptureHeading: '1 Korintasve 15:3–5',
      scene4Closing: 'Faleminderit që ndoqët dhe lexuat. Mos hezitoni të eksploroni më tej në këtë aplikacion.',
      scriptureReference: '1 Korintasve 15:3-5',
      verses: [
        {
          reference: '1 Korintasve 15:3',
          text: 'Sepse së pari ju transmetova atë që edhe vetë e mora: që Krishti vdiq për mëkatet tona sipas Shkrimeve;',
        },
        {
          reference: '1 Korintasve 15:4',
          text: 'dhe se u varros, dhe se u ringjall të tretën ditë sipas Shkrimeve;',
        },
        {
          reference: '1 Korintasve 15:5',
          text: 'dhe se iu shfaq Kefës dhe pastaj të dymbëdhjetëve.',
        },
      ],
      corePillars: [
        {
          title: 'Krishti vdiq për mëkatet tona',
          description: 'Jezusi mori mbi vete dënimin tonë për të na pajtuar me Perëndinë.',
        },
        {
          title: 'Ai u varros',
          description: 'Një ngjarje reale historike e dëshmuar nga ushtarët romakë dhe dëshmitarët.',
        },
        {
          title: 'U ringjall ditën e tretë',
          description: 'Fitorja mbi vdekjen që vërteton se Jezusi është Biri i Perëndisë.',
        },
        {
          title: 'Iu shfaq dëshmitarëve',
          description: 'Iu shfaq Kefës (Pjetrit) dhe pastaj të dymbëdhjetëve si dëshmi e gjallë historike.',
        },
      ],
      faithPrayerTitle: 'Lutje Besimi dhe Pranimi',
      faithPrayerText: '«Zot Jezus, e pranoj se kam mëkatuar dhe kam nevojë për hirin Tënd. Besoj se ke vdekur në kryq për mëkatet e mia dhe je ringjallur. Të lutem më fal dhe eja në jetën time si Zot dhe Shpëtimtar. Amen.»',
    },
    mediaSection: {
      title: 'Galeria e Videove',
      subtitle: 'Video rreth Ungjillit dhe provave historike të ringjalljes.',
    },
    apologeticsSection: {
      title: 'Përgjigje mbi të Vërtetën (Apologjetikë)',
      subtitle: 'Përgjigje të argumentuara mbi Ateizmin, Islamin, Hinduizmin dhe Judaizmin.',
      searchPlaceholder: 'Kërko një pyetje...',
      categories: {
        all: 'Të gjitha temat',
        atheism: 'Ateizmi & Shkenca',
        islam: 'Islami & Bibla',
        hinduism: 'Hinduizmi & Karma',
        judaism: 'Judaizmi & Mesia',
      },
    },
    resourceSection: {
      title: 'Artikuj dhe Udhëzues Besimi',
      subtitle: 'Themelat e jetës së krishterë dhe rritjes shpirtërore.',
    },
    // machine-quality draft, not checked by native speaker
    churchSection: {
      title: 'Kishat në Zvicër',
      subtitle: 'Gjej një kishë për të takuar besimtarë të tjerë dhe për të bërë pyetjet e tua.',
    },
    nextStepsSection: {
      title: 'Hapat e Tu të Radhës',
      subtitle: 'Nisja e ecjes tënde personale me Perëndinë.',
      step1Title: '1. Lutu dhe beso në Krishtin',
      step1Desc: 'Fol me Perëndinë me zemër të sinqertë.',
      step2Title: '2. Lexo Ungjillin sipas Gjonit',
      step2Desc: 'Zbulo jetën dhe mësimet e Jezusit.',
      step3Title: '3. Bashkohu me një kishë lokale',
      step3Desc: 'Bashkësia të forcon dhe të jep mbështetje.',
      step4Title: '4. Ndaj dëshminë tënde',
      step4Desc: 'Tregoju të tjerëve dashurinë e Zotit.',
    },
    // machine-quality draft, not checked by native speaker
    ui: {
      moreVideos: 'Më shumë video',
      back: 'Kthehu',
      videoLibrary: 'Videoteka',
      all: 'Të gjitha',
      english: 'Anglisht',
      longVideo: 'Video e gjatë',
      topics: {
        goodnews: 'Lajmi i Mirë',
        jesus: 'Jezusi',
        science: 'Shkenca',
        morality: 'Morali',
        suffering: 'Vuajtja',
        religions: 'Fe të tjera',
        bible: 'Bibla',
      },
      playVideo: 'Luaj videon',
      closeVideo: 'Mbyll videon',
      videoLanguage: 'Gjuha e videos',
      selectLanguage: 'Zgjidh gjuhën e aplikacionit',
      badgeVideos: 'Galeria e videove',
      badgeQuestions: 'Apologjetikë e krishterë dhe e vërteta',
      badgeNextSteps: 'Duke ecur në besim',
      clear: 'Pastro',
      expandAll: 'Hap të gjitha',
      collapseAll: 'Mbyll të gjitha',
      noResults: 'Asnjë pyetje nuk përputhet me kërkimin tënd. Provo një temë ose fjalë tjetër kyçe.',
      christianApologetics: 'Apologjetikë e krishterë',
      coreProposition: 'Teza kryesore:',
      defenseHeading: 'Mbrojtje filozofike dhe teologjike',
      crossReferences: 'Referenca kryesore biblike',
      thinkers: 'Mendimtarë dhe dijetarë të rekomanduar',
      copied: 'U kopjua!',
      copyAnswer: 'Kopjo përgjigjen e plotë',
      copyText: {
        question: 'Pyetja',
        summary: 'Përmbledhje',
        answer: 'Përgjigje e detajuar',
        scriptures: 'Shkrime kryesore',
        thinkers: 'Apologjetë të rekomanduar',
      },
      btnPray: 'Bëj lutjen e pranimit',
      btnRead: 'Lexo Shkrimet',
      btnConnect: 'Gjej një kishë',
      btnShare: 'Ndaje këtë aplikacion',
      shareText: 'Zbulo Lajmin e Mirë dhe përgjigje për pyetjet e besimit në 15 gjuhë.',
      linkCopied: 'Lidhja u kopjua në clipboard!',
      closePrayer: 'Mbyll lutjen',
      prayerHeading: 'Pranimi i dhuratës falas të hirit të Perëndisë',
      prayerIntro: 'Perëndia e njeh zemrën tënde. Lutja nuk është të thuash fjalë magjike, por një qëndrim i sinqertë pendimi dhe besimi, duke e pranuar Jezusin si Zotin dhe Shpëtimtarin tënd.',
      prayedBtn: 'E bëra këtë lutje me gjithë zemër',
      copy: 'Kopjo',
      copiedShort: 'U kopjua',
      welcomeFamily: 'Mirë se erdhe në familjen e Perëndisë!',
      welcomeLuke: 'Luka 15:10 na thotë se ka gëzim përpara engjëjve të Perëndisë për një mëkatar të vetëm që pendohet. Emri yt është shkruar në Librin e Jetës.',
      whatNext: 'Çfarë të bësh tani:',
      next1: 'Fol me Perëndinë çdo ditë në lutje, si me një mik të ngushtë.',
      next2: 'Lexo Ungjillin sipas Gjonit për të njohur Jezusin.',
      next3: 'Gjej një kishë lokale që beson Biblën për të rritur në bashkësi.',
      continueExploring: 'Vazhdo të zbulosh',
      readArticle: 'Lexo artikullin',
      closeArticle: 'Mbyll artikullin',
      scriptureRefs: 'Referenca biblike',
      visitWebsite: 'Vizito faqen e internetit',
    },
    // machine-quality draft, not checked by native speaker
    videos: [
      {
        id: 'vid-1',
        youtubeId: 'KE6Y_GPxvSc',
        title: 'Ringjallja në 2 minuta!',
        topic: 'goodnews',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-2',
        youtubeId: 'sSQDov6NNp0',
        title: 'Kush mendonte Jezusi se ishte?',
        topic: 'jesus',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-3',
        youtubeId: 'OxiAikEk2vU',
        title: 'Argumenti moral',
        topic: 'morality',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-4',
        youtubeId: '4qhQRMhUK1o',
        title: 'A u ringjall Jezusi nga të vdekurit? – Pjesa 1: Faktet',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-5',
        youtubeId: '6SbJ4p6WiZE',
        title: 'A u ringjall Jezusi nga të vdekurit? – Pjesa 2: Shpjegimi',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-6',
        youtubeId: 'RRyq6RwzlEM',
        title: 'Si mund të jetë Jezusi e vetmja rrugë?',
        topic: 'religions',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-7',
        youtubeId: '6CulBuMCLg0',
        title: 'Argumenti kozmologjik kalam – Pjesa 1: Shkencor',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-8',
        youtubeId: 'EE76nwimuT0',
        title: 'Rregullimi i imët i universit',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-9',
        youtubeId: 'k64YJYBUFLM',
        title: 'Vuajtja dhe e keqja: problemi logjik',
        topic: 'suffering',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-10',
        youtubeId: '6NIB_n8Y66o',
        title: 'God of Wonders (2008) | Dokumentar | John Whitcomb | Dan Sheedy | Don B. DeYoung',
        topic: 'science',
        source: 'Christian Movies',
        long: true,
      },
      {
        id: 'vid-11',
        youtubeId: '7_CGP-12AE0',
        title: 'Historia e Biblës: për çfarë flet nga fillimi në fund',
        topic: 'bible',
        source: 'BibleProject',
      },
    ],
    // machine-quality draft, not checked by native speaker
    apologetics: [
      {
        id: 'ath-1',
        worldview: 'atheism',
        question: 'Si e dimë se Perëndia ekziston? Po origjina dhe rregullimi i imët i universit?',
        shortAnswer: 'Argumenti kozmologjik kalam dhe rregullimi i imët i kozmosit tregojnë se universi ynë ka pasur një fillim absolut dhe është kalibruar me një saktësi matematikore ekstreme.',
        detailedAnswer: 'Astrofizika moderne vërteton se koha, hapësira, materia dhe energjia filluan të ekzistojnë me Big Bengun. Gjithçka që fillon të ekzistojë ka një shkak që e kapërcen hapësirën dhe kohën. Veç kësaj, konstantet themelore të fizikës (konstantja e gravitetit, forca e fortë bërthamore, konstantja kozmologjike) janë rregulluar me saktësi 1 me 10^120, diçka si të godasësh një shënjestër 2,5 cm në anën tjetër të universit të vëzhgueshëm. Rastësia e pastër është matematikisht e pambështetshme; një Mendje kozmike e qëllimshme mbetet shpjegimi shkencor dhe filozofik më koherent.',
        keyScriptures: ['Genesis 1:1', 'Psalm 19:1', 'Romans 1:20'],
        recommendedThinkers: ['Dr. William Lane Craig', 'Dr. John Lennox', 'Dr. Stephen Meyer'],
      },
      {
        id: 'ath-2',
        worldview: 'atheism',
        question: 'A mund të ekzistojë një moral objektiv pa Perëndinë?',
        shortAnswer: 'Pa një Ligjvënës transcendent, vlerat morale janë vetëm preferenca shoqërore subjektive ose instinkte tufe të evolucionit.',
        detailedAnswer: 'Nëse ateizmi natyralist është i vërtetë, morali është vetëm një mekanizëm evolucionar për mbijetesën e geneve dhe asnjë detyrim moral objektiv nuk e lidh askënd. Megjithatë, çdo njeri i ndershëm e pranon se genocidi, tortura e të pafajshmëve ose shtypja janë vërtet, objektivisht të këqija, jo thjesht të papëlqyera shoqërisht. Vlerat dhe detyrimet morale objektive supozojnë një standard absolut transcendent të së mirës, të cilin besimi i krishterë e identifikon me karakterin e Perëndisë (siç e shprehu C.S. Lewis në librin «Krishterimi i thjeshtë»).',
        keyScriptures: ['Romans 2:14-15', 'Micah 6:8', 'Matthew 22:37-40'],
        recommendedThinkers: ['C.S. Lewis', 'Dr. Frank Turek', 'Dr. Paul Copan'],
      },
      {
        id: 'ath-3',
        worldview: 'atheism',
        question: 'Çfarë prove historike mbështet ringjalljen fizike të Jezusit?',
        shortAnswer: 'Historianët kritikë pranojnë faktet kryesore: Jezusi vdiq i kryqëzuar, varri ishte bosh, skeptikë përjetuan kthime të papritura dhe Kisha e hershme u rrit shpejt në Jerusalem.',
        detailedAnswer: 'Sipas qasjes së «fakteve minimale», që e pranojnë edhe historianët skeptikë: (1) Jezusi vdiq me kryqëzim romak, (2) u varros në një varr të njohur, (3) varri u gjet bosh nga gra, diçka që asnjë autor i shekullit të parë që shpik një mit nuk do ta shpikte, (4) skeptikë si Jakobi (vëllai i Jezusit) dhe Sauli i Tarsit (përndjekësi) u ndryshuan menjëherë pasi takuan Jezusin e ringjallur dhe (5) dishepujt ishin gati të pësonin torturë dhe martirizim. Njerëzit vdesin për diçka që gabimisht e besojnë të vërtetë, por askush nuk vdes për diçka që e ka shpikur me vetëdije.',
        keyScriptures: ['1 Corinthians 15:3-8', 'Luke 24:36-43', 'Acts 2:22-32'],
        recommendedThinkers: ['Dr. Gary Habermas', 'N.T. Wright', 'Lee Strobel'],
      },
      {
        id: 'isl-1',
        worldview: 'islam',
        question: 'A vdiq Jezusi në kryq, apo u vendos dikush tjetër në vend të tij?',
        shortAnswer: 'Dëshmitë historike njëzëri të shekullit të parë, analizat mjekësore dhe regjistrat ushtarakë romakë konfirmojnë se Jezusi vdiq në kryq, në kundërshtim me sure 4:157, të shkruar 600 vjet më vonë.',
        detailedAnswer: 'Konsensusi i historianëve të krishterë, romakë dhe hebrenj (Taciti, Jozefi, Lukiani) është se Jezusi u ekzekutua nën Ponc Pilatin. Xhelatët romakë rrezikonin vetë ekzekutimin nëse një i burgosur mbijetonte. Sureja An-Nisa 4:157 thotë: «Ata nuk e vranë dhe nuk e kryqëzuan, por iu duk kështu.» Ideja se Allahu i mashtroi vëzhguesit duke ndryshuar fytyrën e një personi tjetër (shpesh mendohet Juda) do ta bënte Perëndinë autor të një mashtrimi fetar botëror për 600 vjet. Vdekja e Jezusit ishte parashikuar te Isaia 53 shekuj më parë dhe u vërtetua nga dëshmitarë okularë që panë brinjën e tij të shpuar dhe prej saj dolën gjak e ujë.',
        keyScriptures: ['Isaiah 53:5', 'John 19:33-35', 'Philippians 2:8'],
        recommendedThinkers: ['Nabeel Qureshi', 'Dr. David Wood', 'Dr. James White'],
      },
      {
        id: 'isl-2',
        worldview: 'islam',
        question: 'Si mund të besojnë të krishterët te Trinia pa rënë në politeizëm (shirk)?',
        shortAnswer: 'Trinia mëson një Qenie (çfarë është Perëndia) në tri Persona (kush është Perëndia), jo tri perëndi të ndara.',
        detailedAnswer: 'Krishterimi është rreptësisht monoteist (Ligji i Përtërirë 6:4). Perëndia është një në thelb dhe në substancë, por ekziston përjetësisht në tri persona të veçantë: Ati, Biri dhe Fryma e Shenjtë. Personi përshkruan «kush», ndërsa natyra ose qenia përshkruan «çfarë». Meqë Perëndia është përjetësisht dashuri (1 Gjonit 4:8), dashuria hyjnore ekzistonte para krijimit mes Atit dhe Birit. Te Jezusi, Perëndia nuk krijoi një hyjni tjetër; vetë Perëndia hyri në historinë njerëzore për të na shpëtuar.',
        keyScriptures: ['Matthew 28:19', '2 Corinthians 13:14', 'John 1:1-3, 14'],
        recommendedThinkers: ['Dr. William Lane Craig', 'St. Augustine', 'Timothy Keller'],
      },
      {
        id: 'isl-3',
        worldview: 'islam',
        question: 'A është ndryshuar Bibla (tahrif)? Sa të besueshme janë dorëshkrimet?',
        shortAnswer: 'Kemi mbi 5.800 dorëshkrime greke të Dhiatës së Re nga disa dekada pas origjinaleve, me 99,5% përputhje të tekstit dhe pa asnjë doktrinë të cenuar.',
        detailedAnswer: 'Dorëshkrimet e Detit të Vdekur, të zbuluara në 1947, provuan se teksti i Dhiatës së Vjetër ka mbetur i njëjtë gjatë një mijë vjetësh. Për Dhiatën e Re, papirusët e hershëm (si P52, rreth vitit 125 pas Krishtit) dhe përkthimet e hershme në siriançe, latinisht dhe koptisht konfirmojnë se Ungjijtë nuk janë rishkruar kurrë. Edhe Kurani, në sure 5:46-47 dhe sure 10:94, i drejton besimtarët të këshillohen me Ungjillin dhe Tevratin që kishin në shekullin e 7-të, duke vërtetuar se Shkrimet nuk ishin humbur.',
        keyScriptures: ['Psalm 119:89', 'Isaiah 40:8', '1 Peter 1:24-25'],
        recommendedThinkers: ['Dr. Daniel Wallace', 'F.F. Bruce', 'Dr. Peter J. Williams'],
      },
      {
        id: 'hin-1',
        worldview: 'hinduism',
        question: 'Si ndryshon Ungjilli i krishterë nga karma, riinkarnimi dhe maja?',
        shortAnswer: 'Karma kërkon ripërtëritje pa fund për të paguar borxhin e vet, pa siguri për t\'u çliruar; Ungjilli ofron hir: Jezusi e pagoi gjithë borxhin një herë e përgjithmonë.',
        detailedAnswer: 'Në mendimin lindor, karma është një ekuilibër kozmik jopersonal që kërkon pafundësisht riinkarnime (samsara) për të shteruar pasojat e jetëve të kaluara, pa asnjë garanci çlirimi (moksha). Përkundrazi, Bibla mëson se njeriu është krijuar sipas shëmbëlltyrës së Perëndisë, jeton një herë dhe pastaj përballet me gjykimin (Hebrenjve 9:27). Në mëshirën e tij, Perëndia ofron hirin (favor i pamerituar): Jezu Krishti i mori mëkatet tona në kryq që të marrim falje të menjëhershme, birësim si fëmijë të Perëndisë dhe jetë të përjetshme si dhuratë, jo si status të fituar.',
        keyScriptures: ['Hebrews 9:27', 'Ephesians 2:8-9', 'Titus 3:5'],
        recommendedThinkers: ['Ravi Zacharias', 'Dr. Vishal Mangalwadi', 'Sadhu Sundar Singh'],
      },
      {
        id: 'hin-2',
        worldview: 'hinduism',
        question: 'A është Perëndia një forcë kozmike jopersonale (Brahman) apo një Atë personal dhe i dashur?',
        shortAnswer: 'Krijuesi nuk është një energji indiferente, por një Qenie personale që kërkon marrëdhënie, e njeh emrin tonë dhe hyri në botën tonë te Jezusi.',
        detailedAnswer: 'Panteizmi e identifikon Perëndinë me universin («gjithçka është një dhe gjithçka është perëndi»). Por nëse Perëndia është gjithçka, atëherë Perëndia përfshin të mirën dhe të keqen, kancerin dhe shërimin, mizorinë dhe dhembshurinë. Perëndia i Biblës është transcendent dhe personal. Ai krijon nga dashuria, ka vullnet, dëshiron marrëdhënie dhe u zbulua në mënyrë të prekshme duke hyrë në historinë njerëzore te Jezu Krishti për të fshirë lotët tanë.',
        keyScriptures: ['John 17:3', 'Psalm 139:1-4', '1 John 4:9-10'],
        recommendedThinkers: ['Dr. L.T. Jeyachandran', 'C.S. Lewis', 'Francis Schaeffer'],
      },
      {
        id: 'jud-1',
        worldview: 'judaism',
        question: 'Ku zbulohet Jezusi në Shkrimet hebraike (Tanakh / Dhiata e Vjetër)?',
        shortAnswer: 'Mbi 300 profeci të veçanta u përmbushën te Jezusi, përfshirë Isain 53, Psalmin 22, Danielin 9 dhe Mikën 5:2.',
        detailedAnswer: 'Shekuj para se të shpikej kryqëzimi romak, Psalmi 22 përshkroi duart dhe këmbët e shpuara dhe hedhjen short për rrobat. Isaia 53 përshkruan Shërbëtorin që vuan: «Ai u shpua për shkak të shkeljeve tona, u shtyp për shkak të paudhësive tona; ndëshkimi që na solli paqen ra mbi të dhe me plagët e tij ne u shëruam.» Danieli 9:24-26 parashikoi se Mesia do të vinte dhe do të «shfaroset» para shkatërrimit të Tempullit të dytë (që ndodhi në vitin 70 pas Krishtit). Mika 5:2 e emëroi Betlehemin Efrata si vendlindjen e tij.',
        keyScriptures: ['Isaiah 53:1-12', 'Psalm 22:1-18', 'Micah 5:2', 'Daniel 9:26'],
        recommendedThinkers: ['Dr. Michael Brown', 'Alfred Edersheim', 'Dr. Mitch Glaser'],
      },
      {
        id: 'jud-2',
        worldview: 'judaism',
        question: 'Pse Jezusi e përmbush Tevratin në vend që ta shfuqizojë?',
        shortAnswer: 'Jezusi erdhi si Qengji përfundimtar i Pashkës dhe Kryeprifti, duke përmbushur sistemin e flijimeve dhe duke nisur Besëlidhjen e Re të parashikuar.',
        detailedAnswer: 'Te Jeremia 31:31-34, Perëndia premtoi një Besëlidhje të Re (Brit Hadasha) me shtëpinë e Izraelit. Flijimet e kafshëve në Tempull ishin hije që tregonin drejt flijimit të vetëm të Mesisë. Jezusi tha: «Mos mendoni se kam ardhur të shfuqizoj Ligjin ose Profetët; nuk kam ardhur t\'i shfuqizoj, por t\'i përmbush» (Mateu 5:17). Në Krishtin, hebrenjtë dhe johebrenjtë bashkohen me anë të besimit në një familje të vetme të Abrahamit.',
        keyScriptures: ['Jeremiah 31:31-34', 'Matthew 5:17', 'Romans 11:17-24'],
        recommendedThinkers: ['Dr. Michael Brown', 'Stan Telchin', 'Jonathan Cahn'],
      },
    ],
    // machine-quality draft, not checked by native speaker
    resources: [
      {
        id: 'art-1',
        title: 'Lajmi i Mirë në 4 kapituj të thjeshtë: krijimi, rënia, shpengimi, rivendosja',
        category: 'Themelet',
        readTime: '4 min lexim',
        summary: 'Historia e madhe e njerëzimit dhe pse Jezusi është ura që na kthen te Perëndia.',
        content: [
          '1. Krijimi: Perëndia e projektoi me dashuri një botë me bukuri, rend dhe dinjitet njerëzor, të krijuar për bashkësi me të.',
          '2. Rënia: Njerëzimi zgjodhi autonominë dhe kryengritjen, duke thyer marrëdhënien tonë me Perëndinë dhe duke sjellë në botë vdekje shpirtërore, faj dhe thyerje.',
          '3. Shpengimi: Meqë nuk mund ta shpëtojmë veten me përpjekje morale ose rituale fetare, Perëndia dërgoi Jezu Krishtin të jetonte jetën pa mëkat që ne nuk mund ta jetonim dhe të vdiste në vendin tonë në kryq.',
          '4. Rivendosja: Përmes ringjalljes trupore të Krishtit, kushdo që i vë besimin atij falet, birësohet si fëmijë i Perëndisë dhe i premtohet rinovim i përjetshëm.',
        ],
        scriptureReferences: ['Genesis 1:27', 'Romans 3:23', 'John 3:16', 'Revelation 21:4'],
      },
      {
        id: 'art-2',
        title: 'Të shpëtuar me anë të hirit, jo me vepra: Lajmi i Mirë radikal',
        category: 'Teologji',
        readTime: '3 min lexim',
        summary: 'Çdo fe e botës u thotë njerëzve çfarë duhet të BËJNË; vetëm Ungjilli shpall çfarë është BËRË tashmë.',
        content: [
          'Shumica e botëkuptimeve paraqesin një shkallë veprash: medito mjaftueshëm, ndiq mjaft ligje, kryej mjaft rituale për të fituar favorin hyjnor.',
          'Krishterimi është i vetëm në shpalljen se Perëndia zbriti shkallën për të shpëtuar ata që ishin plotësisht të pafuqishëm.',
          'Siç thotë Efesianëve 2:8-9: «Sepse jeni të shpëtuar me anë të hirit, nëpërmjet besimit; dhe kjo nuk vjen prej jush, është dhuratë e Perëndisë; nuk vjen nga veprat, që askush të mos mburret.»',
          'Veprat e mira janë fryti i shpëtimit, kurrë rrënja e tij.',
        ],
        scriptureReferences: ['Ephesians 2:8-10', 'Romans 5:8', 'Galatians 2:16'],
      },
      {
        id: 'art-3',
        title: 'Udhëzues besimi për emigrantët dhe të huajt në Zvicër',
        category: 'Bashkësia',
        readTime: '5 min lexim',
        summary: 'Këshilla praktike për të gjetur bashkësi, ushqim shpirtëror dhe komunitet si i huaj ose emigrant në Zvicër.',
        content: [
          'Zhvendosja në Zvicër mund të duket e frikshme: katër gjuhë kombëtare, rregulla lokale të ndryshme dhe struktura shoqërore mjaft të mbyllura.',
          'Komunitetet e krishtera në Cyrih, Gjenevë, Bazel, Bernë dhe Tiçino janë mes vendeve më mikpritëse për të porsaardhurit.',
          'Qoftë se flet gjermanisht, frëngjisht, italisht, spanjisht, portugalisht, shqip, serbisht, filipinisht, tamilisht, bullgarisht, kinezisht, japonisht, dari ose pashtu, ka një kishë lokale ose ndërkombëtare të gjallë që pret të të mirëpresë.',
          'Përdor pjesën «Lidhu» të këtij aplikacioni për të gjetur një kishë pranë teje dhe për të takuar besimtarë të tjerë.',
        ],
        scriptureReferences: ['Leviticus 19:34', 'Hebrews 10:24-25', 'Colossians 3:11'],
      },
    ],
  },

  // 6. PORTUGUESE
  pt: {
    code: 'pt',
    name: 'Portuguese',
    nativeName: 'Português',
    flag: '🇵🇹',
    welcome: 'Olá. Escolha o seu idioma.',
    nav: {
      home: 'Início',
      gospelScripture: 'A Boa Nova',
      media: 'Vídeos & Mídia',
      apologetics: 'Apologética',
      resources: 'Recursos',
      churches: 'Igrejas na Suíça',
      nextSteps: 'Próximos Passos',
    },
    hero: {
      subtitle: 'Fé, razão e esperança eterna',
      description: 'Bem-vindo. Não importa de onde você veio ou qual idioma você fala: descubra a mensagem de Jesus Cristo e respostas seguras para a sua vida.',
      ctaGospel: 'Descobrir a Boa Nova',
      ctaApologetics: 'Ver Respostas',
    },
    gospelMessage: {
      title: 'O coração da Boa Nova',
      subtitle: 'Da Bíblia: 1 Coríntios capítulo 15, versículos 3 a 5',
      scene1Intro: 'Olá e seja muito bem-vindo. Estamos felizes por você estar aqui para explorar a fé e a verdade conosco. De onde quer que você seja, você é bem-vindo.',
      scene2Transition: 'Vamos dedicar um momento para contemplar a mensagem central do Evangelho em 1 Coríntios 15:3–5.',
      scene3ScriptureHeading: '1 Coríntios 15:3–5',
      scene4Closing: 'Obrigado por assistir e ler. Fique à vontade para explorar mais recursos e respostas no aplicativo.',
      scriptureReference: '1 Coríntios 15:3-5',
      verses: [
        {
          reference: '1 Coríntios 15:3',
          text: 'Pois o que transmiti a vocês foi o que primeiro recebi: que Cristo morreu pelos nossos pecados, segundo as Escrituras;',
        },
        {
          reference: '1 Coríntios 15:4',
          text: 'que foi sepultado e que ressuscitou no terceiro dia, segundo as Escrituras;',
        },
        {
          reference: '1 Coríntios 15:5',
          text: 'e que apareceu a Cefas e depois aos Doze.',
        },
      ],
      corePillars: [
        {
          title: 'Cristo morreu pelos nossos pecados',
          description: 'Jesus assumiu o castigo da nossa culpa para nos reconciliar com Deus.',
        },
        {
          title: 'Foi sepultado',
          description: 'Fato histórico comprovado por testemunhas e autoridades romanas.',
        },
        {
          title: 'Ressuscitou ao terceiro dia',
          description: 'A vitória sobre a morte que garante a vida eterna aos que creem.',
        },
        {
          title: 'Apareceu às testemunhas',
          description: 'Apareceu a Cefas (Pedro) e depois aos Doze, comprovando historicamente a ressurreição.',
        },
      ],
      faithPrayerTitle: 'Oração de Fé e Entrega',
      faithPrayerText: '«Senhor Jesus, reconheço que sou pecador e preciso da Tua graça. Creio que morreste na cruz pelos meus pecados e ressuscitaste. Perdoa-me e entra no meu coração como meu Senhor e Salvador. Amém.»',
    },
    mediaSection: {
      title: 'Galeria de Vídeos',
      subtitle: 'Vídeos elucidativos sobre a fé cristã e evidências da ressurreição.',
    },
    apologeticsSection: {
      title: 'Apologética Cristã',
      subtitle: 'Respostas fundamentadas diante do Ateísmo, Islamismo, Hinduísmo e Judaísmo.',
      searchPlaceholder: 'Pesquisar pergunta...',
      categories: {
        all: 'Todos os temas',
        atheism: 'Ateísmo & Ciência',
        islam: 'Islamismo & Bíblia',
        hinduism: 'Hinduísmo & Carma',
        judaism: 'Judaísmo & Messias',
      },
    },
    resourceSection: {
      title: 'Recursos & Guias Bíblicos',
      subtitle: 'Artigos para aprofundar seu conhecimento na Palavra de Deus.',
    },
    // machine-quality draft, not checked by native speaker
    churchSection: {
      title: 'Igrejas na Suíça',
      subtitle: 'Encontre uma igreja para conhecer outros crentes e fazer as suas perguntas.',
    },
    nextStepsSection: {
      title: 'Seus Próximos Passos',
      subtitle: 'Inicie sua caminhada de fé com Jesus hoje mesmo.',
      step1Title: '1. Ore e receba a Cristo',
      step1Desc: 'Fale com Deus com sinceridade de coração.',
      step2Title: '2. Leia o Evangelho de João',
      step2Desc: 'Conheça o ministério e as promessas de Jesus.',
      step3Title: '3. Una-se a uma igreja local',
      step3Desc: 'Cresça junto de irmãos e irmãs na fé.',
      step4Title: '4. Compartilhe o Evangelho',
      step4Desc: 'Leve esta boa notícia a seus amigos e familiares.',
    },
    // machine-quality draft, not checked by native speaker
    ui: {
      moreVideos: 'Mais vídeos',
      back: 'Voltar',
      videoLibrary: 'Videoteca',
      all: 'Todos',
      english: 'Inglês',
      longVideo: 'Vídeo longo',
      topics: {
        goodnews: 'Boa Notícia',
        jesus: 'Jesus',
        science: 'Ciência',
        morality: 'Moral',
        suffering: 'Sofrimento',
        religions: 'Outras religiões',
        bible: 'Bíblia',
      },
      playVideo: 'Reproduzir vídeo',
      closeVideo: 'Fechar vídeo',
      videoLanguage: 'Idioma do vídeo',
      selectLanguage: 'Escolher o idioma do aplicativo',
      badgeVideos: 'Galeria de vídeos',
      badgeQuestions: 'Apologética cristã e verdade',
      badgeNextSteps: 'Caminhando na fé',
      clear: 'Limpar',
      expandAll: 'Expandir tudo',
      collapseAll: 'Recolher tudo',
      noResults: 'Nenhuma pergunta corresponde à sua busca. Tente outro tema ou outra palavra-chave.',
      christianApologetics: 'Apologética cristã',
      coreProposition: 'Ideia central:',
      defenseHeading: 'Defesa filosófica e teológica',
      crossReferences: 'Referências bíblicas principais',
      thinkers: 'Pensadores e estudiosos recomendados',
      copied: 'Copiado!',
      copyAnswer: 'Copiar a resposta completa',
      copyText: {
        question: 'Pergunta',
        summary: 'Resumo',
        answer: 'Resposta detalhada',
        scriptures: 'Passagens bíblicas principais',
        thinkers: 'Apologistas recomendados',
      },
      btnPray: 'Fazer a oração de aceitação',
      btnRead: 'Ler as Escrituras',
      btnConnect: 'Encontrar uma igreja',
      btnShare: 'Compartilhar este app',
      shareText: 'Descubra a Boa Notícia e respostas para perguntas de fé em 15 idiomas.',
      linkCopied: 'Link copiado para a área de transferência!',
      closePrayer: 'Fechar a oração',
      prayerHeading: 'Receber o presente gratuito da graça de Deus',
      prayerIntro: 'Deus conhece o seu coração. Orar não é dizer palavras mágicas, mas ter uma atitude sincera de arrependimento e confiança, recebendo Jesus como seu Senhor e Salvador.',
      prayedBtn: 'Fiz esta oração de todo o coração',
      copy: 'Copiar',
      copiedShort: 'Copiado',
      welcomeFamily: 'Bem-vindo à família de Deus!',
      welcomeLuke: 'Lucas 15:10 nos diz que há alegria diante dos anjos de Deus por um só pecador que se arrepende. O seu nome está escrito no Livro da Vida.',
      whatNext: 'O que fazer agora:',
      next1: 'Fale com Deus todos os dias em oração, como com um amigo próximo.',
      next2: 'Leia o Evangelho de João para conhecer Jesus.',
      next3: 'Encontre uma igreja local fiel à Bíblia para crescer em comunhão.',
      continueExploring: 'Continuar explorando',
      readArticle: 'Ler artigo',
      closeArticle: 'Fechar artigo',
      scriptureRefs: 'Referências bíblicas',
      visitWebsite: 'Visitar o site',
    },
    // machine-quality draft, not checked by native speaker
    videos: [
      {
        id: 'vid-1',
        youtubeId: 'KE6Y_GPxvSc',
        title: 'A ressurreição em 2 minutos!',
        topic: 'goodnews',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-2',
        youtubeId: 'sSQDov6NNp0',
        title: 'Quem Jesus pensava que era?',
        topic: 'jesus',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-3',
        youtubeId: 'OxiAikEk2vU',
        title: 'O argumento moral',
        topic: 'morality',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-4',
        youtubeId: '4qhQRMhUK1o',
        title: 'Jesus ressuscitou dos mortos? – Parte 1: Os fatos',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-5',
        youtubeId: '6SbJ4p6WiZE',
        title: 'Jesus ressuscitou dos mortos? – Parte 2: A explicação',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-6',
        youtubeId: 'RRyq6RwzlEM',
        title: 'Como Jesus pode ser o único caminho?',
        topic: 'religions',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-7',
        youtubeId: '6CulBuMCLg0',
        title: 'O argumento cosmológico kalam – Parte 1: Científico',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-8',
        youtubeId: 'EE76nwimuT0',
        title: 'O ajuste fino do universo',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-9',
        youtubeId: 'k64YJYBUFLM',
        title: 'Sofrimento e mal: o problema lógico',
        topic: 'suffering',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-10',
        youtubeId: '6NIB_n8Y66o',
        title: 'God of Wonders (2008) | Documentário | John Whitcomb | Dan Sheedy | Don B. DeYoung',
        topic: 'science',
        source: 'Christian Movies',
        long: true,
      },
      {
        id: 'vid-11',
        youtubeId: '7_CGP-12AE0',
        title: 'A história da Bíblia: do que ela trata, do início ao fim',
        topic: 'bible',
        source: 'BibleProject',
      },
    ],
    // machine-quality draft, not checked by native speaker
    apologetics: [
      {
        id: 'ath-1',
        worldview: 'atheism',
        question: 'Como sabemos que Deus existe? E a origem e o ajuste fino do universo?',
        shortAnswer: 'O argumento cosmológico kalam e o ajuste fino do cosmos mostram que o nosso universo teve um começo absoluto e está calibrado com uma precisão matemática extrema.',
        detailedAnswer: 'A astrofísica moderna confirma que o tempo, o espaço, a matéria e a energia passaram a existir no Big Bang. Tudo o que começa a existir tem uma causa que transcende o espaço e o tempo. Além disso, as constantes fundamentais da física (a constante gravitacional, a força nuclear forte, a constante cosmológica) estão ajustadas com precisão de 1 em 10^120, algo comparável a acertar um alvo de 2,5 cm do outro lado do universo observável. O simples acaso é matematicamente insustentável; uma Mente cósmica intencional continua sendo a explicação científica e filosófica mais coerente.',
        keyScriptures: ['Genesis 1:1', 'Psalm 19:1', 'Romans 1:20'],
        recommendedThinkers: ['Dr. William Lane Craig', 'Dr. John Lennox', 'Dr. Stephen Meyer'],
      },
      {
        id: 'ath-2',
        worldview: 'atheism',
        question: 'Pode existir moral objetiva sem Deus?',
        shortAnswer: 'Sem um Legislador transcendente, os valores morais são apenas preferências sociais subjetivas ou instintos de rebanho fruto da evolução.',
        detailedAnswer: 'Se o ateísmo naturalista é verdadeiro, a moral é apenas um mecanismo evolutivo para a sobrevivência dos genes, e nenhum dever moral objetivo obriga ninguém. No entanto, todo ser humano honesto reconhece que o genocídio, a tortura de inocentes ou a opressão são realmente, objetivamente maus, e não apenas socialmente malvistos. Valores e deveres morais objetivos pressupõem um padrão absoluto e transcendente de bondade, que o cristianismo identifica com o caráter de Deus (como C.S. Lewis expôs em «Cristianismo puro e simples»).',
        keyScriptures: ['Romans 2:14-15', 'Micah 6:8', 'Matthew 22:37-40'],
        recommendedThinkers: ['C.S. Lewis', 'Dr. Frank Turek', 'Dr. Paul Copan'],
      },
      {
        id: 'ath-3',
        worldview: 'atheism',
        question: 'Que evidências históricas apoiam a ressurreição física de Jesus?',
        shortAnswer: 'Os historiadores críticos admitem os fatos centrais: Jesus morreu crucificado, o túmulo estava vazio, céticos tiveram conversões inesperadas e a Igreja primitiva cresceu rapidamente em Jerusalém.',
        detailedAnswer: 'Pela abordagem dos «fatos mínimos», aceita até por historiadores céticos: (1) Jesus morreu por crucificação romana, (2) foi sepultado em um túmulo conhecido, (3) o túmulo foi encontrado vazio por mulheres, algo que nenhum autor do século I inventando um mito imaginaria, (4) céticos como Tiago (irmão de Jesus) e Saulo de Tarso (o perseguidor) foram transformados de repente depois de encontrar o Jesus ressuscitado, e (5) os discípulos estiveram dispostos a sofrer tortura e martírio. Pessoas morrem por algo que acreditam, por engano, ser verdade, mas ninguém morre por algo que sabe que inventou.',
        keyScriptures: ['1 Corinthians 15:3-8', 'Luke 24:36-43', 'Acts 2:22-32'],
        recommendedThinkers: ['Dr. Gary Habermas', 'N.T. Wright', 'Lee Strobel'],
      },
      {
        id: 'isl-1',
        worldview: 'islam',
        question: 'Jesus morreu na cruz ou colocaram outra pessoa no lugar dele?',
        shortAnswer: 'As evidências históricas unânimes do século I, as análises médicas e os registros militares romanos confirmam que Jesus morreu na cruz, ao contrário da surata 4:157, escrita 600 anos depois.',
        detailedAnswer: 'O consenso dos historiadores cristãos, romanos e judeus (Tácito, Josefo, Luciano) é que Jesus foi executado sob Pôncio Pilatos. Os carrascos romanos corriam o risco de ser executados se um prisioneiro sobrevivesse. A surata An-Nisa 4:157 diz: «Não o mataram nem o crucificaram, mas assim lhes pareceu.» A ideia de que Alá enganou os observadores mudando o rosto de outra pessoa (muitas vezes se pensa em Judas) faria de Deus o autor de um engano religioso mundial por 600 anos. A morte de Jesus foi profetizada em Isaías 53 séculos antes e confirmada por testemunhas oculares que viram o lado dele ser perfurado e sair sangue e água.',
        keyScriptures: ['Isaiah 53:5', 'John 19:33-35', 'Philippians 2:8'],
        recommendedThinkers: ['Nabeel Qureshi', 'Dr. David Wood', 'Dr. James White'],
      },
      {
        id: 'isl-2',
        worldview: 'islam',
        question: 'Como os cristãos podem crer na Trindade sem cair no politeísmo (shirk)?',
        shortAnswer: 'A Trindade ensina um só Ser (o que Deus é) em três Pessoas (quem Deus é), e não três deuses separados.',
        detailedAnswer: 'O cristianismo é estritamente monoteísta (Deuteronômio 6:4). Deus é um só em essência e substância, mas existe eternamente em três pessoas distintas: o Pai, o Filho e o Espírito Santo. Pessoa descreve o «quem»; natureza ou ser descreve o «quê». Como Deus é amor eternamente (1 João 4:8), o amor divino existia antes da criação entre o Pai e o Filho. Em Jesus, Deus não criou outra divindade; o próprio Deus entrou na história humana para nos resgatar.',
        keyScriptures: ['Matthew 28:19', '2 Corinthians 13:14', 'John 1:1-3, 14'],
        recommendedThinkers: ['Dr. William Lane Craig', 'St. Augustine', 'Timothy Keller'],
      },
      {
        id: 'isl-3',
        worldview: 'islam',
        question: 'A Bíblia foi alterada (tahrif)? Quão confiáveis são os manuscritos?',
        shortAnswer: 'Temos mais de 5.800 manuscritos gregos do Novo Testamento, de poucas décadas depois dos originais, com 99,5% de coincidência textual e nenhuma doutrina comprometida.',
        detailedAnswer: 'Os Manuscritos do Mar Morto, descobertos em 1947, provaram que o texto do Antigo Testamento permaneceu idêntico ao longo de mil anos. Quanto ao Novo Testamento, os papiros mais antigos (como o P52, de cerca de 125 d.C.) e as primeiras traduções para o siríaco, o latim e o copta confirmam que os Evangelhos nunca foram reescritos. Até o Alcorão, na surata 5:46-47 e na surata 10:94, orienta os crentes a consultar o Evangelho e a Torá que possuíam no século VII, confirmando que as Escrituras não tinham sido perdidas.',
        keyScriptures: ['Psalm 119:89', 'Isaiah 40:8', '1 Peter 1:24-25'],
        recommendedThinkers: ['Dr. Daniel Wallace', 'F.F. Bruce', 'Dr. Peter J. Williams'],
      },
      {
        id: 'hin-1',
        worldview: 'hinduism',
        question: 'Em que o Evangelho cristão difere do carma, da reencarnação e de maia?',
        shortAnswer: 'O carma exige renascimentos sem fim para pagar a própria dívida, sem certeza de escapar; o Evangelho oferece graça: Jesus pagou toda a dívida de uma vez por todas.',
        detailedAnswer: 'No pensamento oriental, o carma é um equilíbrio cósmico impessoal que exige inúmeras reencarnações (samsara) para esgotar as consequências de vidas passadas, sem garantia de libertação (moksha). Em contraste, a Bíblia ensina que o ser humano é feito à imagem de Deus, vive uma só vez e depois enfrenta o juízo (Hebreus 9:27). Em sua misericórdia, Deus oferece graça (favor imerecido): Jesus Cristo carregou os nossos pecados na cruz para que recebamos perdão imediato, adoção como filhos de Deus e vida eterna como presente, e não como um status conquistado.',
        keyScriptures: ['Hebrews 9:27', 'Ephesians 2:8-9', 'Titus 3:5'],
        recommendedThinkers: ['Ravi Zacharias', 'Dr. Vishal Mangalwadi', 'Sadhu Sundar Singh'],
      },
      {
        id: 'hin-2',
        worldview: 'hinduism',
        question: 'Deus é uma força cósmica impessoal (Brahman) ou um Pai pessoal e amoroso?',
        shortAnswer: 'O Criador não é uma energia indiferente, mas um Ser pessoal que busca relacionamento, conhece o nosso nome e entrou em nosso mundo em Jesus.',
        detailedAnswer: 'O panteísmo identifica Deus com o universo («tudo é um, e tudo é deus»). Mas se Deus é tudo, então Deus abrange o bem e o mal, o câncer e a cura, a crueldade e a compaixão. O Deus da Bíblia é transcendente e pessoal. Ele cria por amor, tem vontade, deseja relacionamento e se revelou de forma concreta ao entrar na história humana em Jesus Cristo para enxugar as nossas lágrimas.',
        keyScriptures: ['John 17:3', 'Psalm 139:1-4', '1 John 4:9-10'],
        recommendedThinkers: ['Dr. L.T. Jeyachandran', 'C.S. Lewis', 'Francis Schaeffer'],
      },
      {
        id: 'jud-1',
        worldview: 'judaism',
        question: 'Onde Jesus é revelado nas Escrituras hebraicas (Tanakh / Antigo Testamento)?',
        shortAnswer: 'Mais de 300 profecias específicas se cumpriram em Jesus, entre elas Isaías 53, Salmo 22, Daniel 9 e Miqueias 5:2.',
        detailedAnswer: 'Séculos antes de a crucificação romana ser inventada, o Salmo 22 descreveu mãos e pés traspassados e a divisão das vestes por sorteio. Isaías 53 descreve o Servo sofredor: «Ele foi traspassado por causa das nossas transgressões, esmagado por causa das nossas iniquidades; o castigo que nos trouxe a paz estava sobre ele, e pelas suas feridas fomos curados.» Daniel 9:24-26 previu que o Messias viria e seria «cortado» antes da destruição do segundo Templo (ocorrida em 70 d.C.). Miqueias 5:2 apontou Belém Efrata como o lugar do seu nascimento.',
        keyScriptures: ['Isaiah 53:1-12', 'Psalm 22:1-18', 'Micah 5:2', 'Daniel 9:26'],
        recommendedThinkers: ['Dr. Michael Brown', 'Alfred Edersheim', 'Dr. Mitch Glaser'],
      },
      {
        id: 'jud-2',
        worldview: 'judaism',
        question: 'Por que Jesus cumpre a Torá em vez de aboli-la?',
        shortAnswer: 'Jesus veio como o Cordeiro pascal e o Sumo Sacerdote definitivo, cumprindo o sistema de sacrifícios e inaugurando a Nova Aliança profetizada.',
        detailedAnswer: 'Em Jeremias 31:31-34, Deus prometeu uma Nova Aliança (Brit Chadashá) com a casa de Israel. Os sacrifícios de animais no Templo eram sombras que apontavam para o sacrifício único do Messias. Jesus declarou: «Não pensem que vim abolir a Lei ou os Profetas; não vim abolir, mas cumprir» (Mateus 5:17). Em Cristo, judeus e não judeus são unidos pela fé em uma única família de Abraão.',
        keyScriptures: ['Jeremiah 31:31-34', 'Matthew 5:17', 'Romans 11:17-24'],
        recommendedThinkers: ['Dr. Michael Brown', 'Stan Telchin', 'Jonathan Cahn'],
      },
    ],
    // machine-quality draft, not checked by native speaker
    resources: [
      {
        id: 'art-1',
        title: 'A Boa Notícia em 4 capítulos simples: criação, queda, redenção, restauração',
        category: 'Fundamentos',
        readTime: '4 min de leitura',
        summary: 'A grande história da humanidade e por que Jesus é a ponte de volta para Deus.',
        content: [
          '1. Criação: Deus projetou com amor um mundo de beleza, ordem e dignidade humana, criado para a comunhão com ele.',
          '2. Queda: a humanidade escolheu a autonomia e a rebeldia, rompendo o nosso relacionamento com Deus e trazendo ao mundo morte espiritual, culpa e quebrantamento.',
          '3. Redenção: incapazes de nos salvar por esforços morais ou rituais religiosos, Deus enviou Jesus Cristo para viver a vida sem pecado que nós não conseguíamos viver e morrer em nosso lugar na cruz.',
          '4. Restauração: pela ressurreição corporal de Cristo, todo aquele que confia nele é perdoado, adotado como filho de Deus e recebe a promessa de renovação eterna.',
        ],
        scriptureReferences: ['Genesis 1:27', 'Romans 3:23', 'John 3:16', 'Revelation 21:4'],
      },
      {
        id: 'art-2',
        title: 'Salvos pela graça, não pelas obras: a Boa Notícia radical',
        category: 'Teologia',
        readTime: '3 min de leitura',
        summary: 'Toda religião do mundo diz à humanidade o que ela deve FAZER; só o Evangelho anuncia o que já foi FEITO.',
        content: [
          'A maioria das visões de mundo apresenta uma escada de obras: meditar o bastante, obedecer a leis suficientes, realizar rituais suficientes para merecer o favor divino.',
          'O cristianismo é único ao anunciar que Deus desceu a escada para resgatar quem estava completamente sem ajuda.',
          'Como diz Efésios 2:8-9: «Porque pela graça vocês são salvos, mediante a fé; e isso não vem de vocês, é dom de Deus; não por obras, para que ninguém se glorie.»',
          'As boas obras são o fruto da salvação, nunca a sua raiz.',
        ],
        scriptureReferences: ['Ephesians 2:8-10', 'Romans 5:8', 'Galatians 2:16'],
      },
      {
        id: 'art-3',
        title: 'Guia de fé para migrantes e estrangeiros na Suíça',
        category: 'Comunidade',
        readTime: '5 min de leitura',
        summary: 'Dicas práticas para encontrar comunhão, alimento espiritual e comunidade como expatriado ou migrante na Suíça.',
        content: [
          'Mudar-se para a Suíça pode parecer intimidador: quatro idiomas nacionais, regras locais diferentes e estruturas sociais bastante reservadas.',
          'As comunidades cristãs de Zurique, Genebra, Basileia, Berna e do Tessino estão entre os lugares mais acolhedores para quem acaba de chegar.',
          'Quer você fale alemão, francês, italiano, espanhol, português, albanês, sérvio, filipino, tâmil, búlgaro, chinês, japonês, dari ou pashto, há uma igreja local ou internacional viva esperando para recebê-lo.',
          'Use a seção «Conectar» deste app para encontrar uma igreja perto de você e conhecer outros crentes.',
        ],
        scriptureReferences: ['Leviticus 19:34', 'Hebrews 10:24-25', 'Colossians 3:11'],
      },
    ],
  },

  // 7. SPANISH
  es: {
    code: 'es',
    name: 'Spanish',
    nativeName: 'Español',
    flag: '🇪🇸',
    welcome: 'Hola. Elige tu idioma.',
    nav: {
      home: 'Inicio',
      gospelScripture: 'La Buena Noticia',
      media: 'Videos & Medios',
      apologetics: 'Apologética',
      resources: 'Recursos',
      churches: 'Iglesias en Suiza',
      nextSteps: 'Próximos Pasos',
    },
    hero: {
      subtitle: 'Fe, razón y esperanza eterna',
      description: 'Bienvenido. No importa de dónde vengas ni qué idioma hables: descubre el mensaje liberador de Jesucristo y respuestas fundamentadas a las grandes preguntas.',
      ctaGospel: 'Descubre la Buena Noticia',
      ctaApologetics: 'Preguntas de Verdad',
    },
    gospelMessage: {
      title: 'El corazón de la Buena Noticia',
      subtitle: 'De la Biblia: 1 Corintios capítulo 15, versículos 3 al 5',
      scene1Intro: 'Hola y bienvenido. Estamos muy contentos de que estés aquí para explorar la fe y la verdad juntos. No importa de dónde seas, eres bienvenido.',
      scene2Transition: 'Tomemos un momento para contemplar el mensaje medular del Evangelio en 1 Corintios 15:3–5.',
      scene3ScriptureHeading: '1 Corintios 15:3–5',
      scene4Closing: 'Gracias por mirar y leer. Siéntete libre de explorar más recursos y respuestas en esta aplicación.',
      scriptureReference: '1 Corintios 15:3-5',
      verses: [
        {
          reference: '1 Corintios 15:3',
          text: 'Porque ante todo les transmití a ustedes lo que yo mismo recibí: que Cristo murió por nuestros pecados según las Escrituras;',
        },
        {
          reference: '1 Corintios 15:4',
          text: 'que fue sepultado y que resucitó al tercer día según las Escrituras;',
        },
        {
          reference: '1 Corintios 15:5',
          text: 'y que apareció a Cefas, y después a los doce.',
        },
      ],
      corePillars: [
        {
          title: 'Cristo murió por nuestros pecados',
          description: 'Jesús pagó la deuda de nuestra falta para reconciliarnos con Dios.',
        },
        {
          title: 'Fue sepultado',
          description: 'Un hecho histórico concreto registrado por testigos y fuentes históricas.',
        },
        {
          title: 'Resucitó al tercer día',
          description: 'La victoria sobre la muerte que valida a Jesús como el Hijo de Dios.',
        },
        {
          title: 'Apareció a los testigos',
          description: 'Se apareció a Cefas (Pedro) y después a los doce discípulos, confirmando su victoria sobre la muerte.',
        },
      ],
      faithPrayerTitle: 'Oración de Fe y Aceptación',
      faithPrayerText: '«Señor Jesús, reconozco que he pecado y que necesito de Tu gracia. Creo que moriste en la cruz por mis pecados y resucitaste. Perdóname y entra en mi vida como mi Señor y Salvador. Amén.»',
    },
    mediaSection: {
      title: 'Galería de Videos',
      subtitle: 'Contenido multimedia sobre el Evangelio, la ciencia y la historia de Jesús.',
    },
    apologeticsSection: {
      title: 'Apologética Cristiana',
      subtitle: 'Respuestas rigurosas frente al Ateísmo, el Islam, el Hinduismo y el Judaísmo.',
      searchPlaceholder: 'Buscar una pregunta...',
      categories: {
        all: 'Todos los temas',
        atheism: 'Ateísmo & Ciencia',
        islam: 'Islam & Biblia',
        hinduism: 'Hinduismo & Karma',
        judaism: 'Judaísmo & Mesías',
      },
    },
    resourceSection: {
      title: 'Recursos y Guías de Fe',
      subtitle: 'Artículos para cimentar tu vida espiritual en Cristo.',
    },
    // machine-quality draft, not checked by native speaker
    churchSection: {
      title: 'Iglesias en Suiza',
      subtitle: 'Encuentra una iglesia para conocer a otros creyentes y hacer tus preguntas.',
    },
    nextStepsSection: {
      title: 'Tus Próximos Pasos',
      subtitle: 'Cómo empezar y crecer en tu relación con Dios.',
      step1Title: '1. Ora y recibe a Cristo',
      step1Desc: 'Habla con Dios con sinceridad desde el corazón.',
      step2Title: '2. Lee el Evangelio de Juan',
      step2Desc: 'Descubre quién es Jesús y Sus promesas de vida.',
      step3Title: '3. Únete a una comunidad local',
      step3Desc: 'El compañerismo fortalece tu fe y te acompaña.',
      step4Title: '4. Comparte las Buenas Nuevas',
      step4Desc: 'Anuncia a otros el amor transformador de Dios.',
    },
    // machine-quality draft, not checked by native speaker
    ui: {
      moreVideos: 'Más videos',
      back: 'Volver',
      videoLibrary: 'Videoteca',
      all: 'Todos',
      english: 'Inglés',
      longVideo: 'Video largo',
      topics: {
        goodnews: 'Buena Noticia',
        jesus: 'Jesús',
        science: 'Ciencia',
        morality: 'Moral',
        suffering: 'Sufrimiento',
        religions: 'Otras religiones',
        bible: 'Biblia',
      },
      playVideo: 'Reproducir video',
      closeVideo: 'Cerrar video',
      videoLanguage: 'Idioma del video',
      selectLanguage: 'Elegir el idioma de la aplicación',
      badgeVideos: 'Galería de videos',
      badgeQuestions: 'Apologética cristiana y verdad',
      badgeNextSteps: 'Caminando en la fe',
      clear: 'Borrar',
      expandAll: 'Expandir todo',
      collapseAll: 'Contraer todo',
      noResults: 'Ninguna pregunta coincide con tu búsqueda. Prueba con otro tema o palabra clave.',
      christianApologetics: 'Apologética cristiana',
      coreProposition: 'Idea central:',
      defenseHeading: 'Defensa filosófica y teológica',
      crossReferences: 'Referencias bíblicas clave',
      thinkers: 'Pensadores y eruditos recomendados',
      copied: '¡Copiado!',
      copyAnswer: 'Copiar la respuesta completa',
      copyText: {
        question: 'Pregunta',
        summary: 'Resumen',
        answer: 'Respuesta detallada',
        scriptures: 'Pasajes bíblicos clave',
        thinkers: 'Apologistas recomendados',
      },
      btnPray: 'Hacer la oración de aceptación',
      btnRead: 'Leer las Escrituras',
      btnConnect: 'Buscar una iglesia',
      btnShare: 'Compartir esta app',
      shareText: 'Descubre la Buena Noticia y respuestas a preguntas de fe en 15 idiomas.',
      linkCopied: '¡Enlace copiado al portapapeles!',
      closePrayer: 'Cerrar la oración',
      prayerHeading: 'Recibir el regalo gratuito de la gracia de Dios',
      prayerIntro: 'Dios conoce tu corazón. Orar no consiste en decir palabras mágicas, sino en tener una actitud sincera de arrepentimiento y confianza, y recibir a Jesús como tu Señor y Salvador.',
      prayedBtn: 'Hice esta oración con todo mi corazón',
      copy: 'Copiar',
      copiedShort: 'Copiado',
      welcomeFamily: '¡Bienvenido a la familia de Dios!',
      welcomeLuke: 'Lucas 15:10 nos dice que hay gozo delante de los ángeles de Dios por un solo pecador que se arrepiente. Tu nombre está escrito en el Libro de la Vida.',
      whatNext: 'Qué hacer ahora:',
      next1: 'Habla con Dios cada día en oración, como con un amigo cercano.',
      next2: 'Lee el Evangelio de Juan para conocer a Jesús.',
      next3: 'Busca una iglesia local fiel a la Biblia para crecer en comunión.',
      continueExploring: 'Seguir explorando',
      readArticle: 'Leer artículo',
      closeArticle: 'Cerrar artículo',
      scriptureRefs: 'Referencias bíblicas',
      visitWebsite: 'Visitar el sitio web',
    },
    // machine-quality draft, not checked by native speaker
    videos: [
      {
        id: 'vid-1',
        youtubeId: 'KE6Y_GPxvSc',
        title: '¡La resurrección en 2 minutos!',
        topic: 'goodnews',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-2',
        youtubeId: 'sSQDov6NNp0',
        title: '¿Quién pensaba Jesús que era?',
        topic: 'jesus',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-3',
        youtubeId: 'OxiAikEk2vU',
        title: 'El argumento moral',
        topic: 'morality',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-4',
        youtubeId: '4qhQRMhUK1o',
        title: '¿Resucitó Jesús de entre los muertos? – Parte 1: Los hechos',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-5',
        youtubeId: '6SbJ4p6WiZE',
        title: '¿Resucitó Jesús de entre los muertos? – Parte 2: La explicación',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-6',
        youtubeId: 'RRyq6RwzlEM',
        title: '¿Cómo puede Jesús ser el único camino?',
        topic: 'religions',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-7',
        youtubeId: '6CulBuMCLg0',
        title: 'El argumento cosmológico kalam – Parte 1: Científico',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-8',
        youtubeId: 'EE76nwimuT0',
        title: 'El ajuste fino del universo',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-9',
        youtubeId: 'k64YJYBUFLM',
        title: 'Sufrimiento y mal: el problema lógico',
        topic: 'suffering',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-10',
        youtubeId: '6NIB_n8Y66o',
        title: 'God of Wonders (2008) | Documental | John Whitcomb | Dan Sheedy | Don B. DeYoung',
        topic: 'science',
        source: 'Christian Movies',
        long: true,
      },
      {
        id: 'vid-11',
        youtubeId: '7_CGP-12AE0',
        title: 'La historia de la Biblia: de qué trata de principio a fin',
        topic: 'bible',
        source: 'BibleProject',
      },
    ],
    // machine-quality draft, not checked by native speaker
    apologetics: [
      {
        id: 'ath-1',
        worldview: 'atheism',
        question: '¿Cómo sabemos que Dios existe? ¿Qué pasa con el origen y el ajuste fino del universo?',
        shortAnswer: 'El argumento cosmológico kalam y el ajuste fino del cosmos muestran que nuestro universo tuvo un comienzo absoluto y está calibrado con una precisión matemática extrema.',
        detailedAnswer: 'La astrofísica moderna confirma que el tiempo, el espacio, la materia y la energía comenzaron a existir con el Big Bang. Todo lo que comienza a existir tiene una causa que trasciende el espacio y el tiempo. Además, las constantes fundamentales de la física (la constante gravitatoria, la fuerza nuclear fuerte, la constante cosmológica) están ajustadas con una precisión de 1 en 10^120, comparable a acertar en un blanco de 2,5 cm al otro lado del universo observable. El puro azar es matemáticamente insostenible; una Mente cósmica intencional sigue siendo la explicación científica y filosófica más coherente.',
        keyScriptures: ['Genesis 1:1', 'Psalm 19:1', 'Romans 1:20'],
        recommendedThinkers: ['Dr. William Lane Craig', 'Dr. John Lennox', 'Dr. Stephen Meyer'],
      },
      {
        id: 'ath-2',
        worldview: 'atheism',
        question: '¿Puede existir una moral objetiva sin Dios?',
        shortAnswer: 'Sin un Legislador trascendente, los valores morales son solo preferencias sociales subjetivas o instintos de manada fruto de la evolución.',
        detailedAnswer: 'Si el ateísmo naturalista es verdadero, la moral es solo un mecanismo evolutivo para la supervivencia de los genes, y ningún deber moral objetivo obliga a nadie. Sin embargo, todo ser humano honesto reconoce que el genocidio, la tortura de inocentes o la opresión son realmente, objetivamente malos, y no solo mal vistos socialmente. Los valores y deberes morales objetivos presuponen una norma absoluta y trascendente del bien, que la fe cristiana identifica con el carácter de Dios (como expresó C.S. Lewis en «Mero cristianismo»).',
        keyScriptures: ['Romans 2:14-15', 'Micah 6:8', 'Matthew 22:37-40'],
        recommendedThinkers: ['C.S. Lewis', 'Dr. Frank Turek', 'Dr. Paul Copan'],
      },
      {
        id: 'ath-3',
        worldview: 'atheism',
        question: '¿Qué evidencias históricas respaldan la resurrección física de Jesús?',
        shortAnswer: 'Los historiadores críticos admiten los hechos fundamentales: Jesús murió crucificado, la tumba estaba vacía, escépticos tuvieron conversiones inesperadas y la Iglesia primitiva creció con fuerza en Jerusalén.',
        detailedAnswer: 'Según el enfoque de los «hechos mínimos», aceptado incluso por historiadores escépticos: (1) Jesús murió por crucifixión romana, (2) fue sepultado en una tumba conocida, (3) la tumba fue encontrada vacía por mujeres, algo que ningún autor del siglo I que inventara un mito habría imaginado, (4) escépticos como Santiago (el hermano de Jesús) y Saulo de Tarso (el perseguidor) cambiaron de golpe tras encontrarse con Jesús resucitado, y (5) los discípulos estuvieron dispuestos a sufrir tortura y martirio. Se puede morir por algo que se cree verdadero por error, pero nadie muere por algo que sabe que inventó.',
        keyScriptures: ['1 Corinthians 15:3-8', 'Luke 24:36-43', 'Acts 2:22-32'],
        recommendedThinkers: ['Dr. Gary Habermas', 'N.T. Wright', 'Lee Strobel'],
      },
      {
        id: 'isl-1',
        worldview: 'islam',
        question: '¿Murió Jesús en la cruz o pusieron a otra persona en su lugar?',
        shortAnswer: 'Las pruebas históricas unánimes del siglo I, los análisis médicos y los registros militares romanos confirman que Jesús murió en la cruz, en contra de la sura 4:157, escrita 600 años después.',
        detailedAnswer: 'El consenso de los historiadores cristianos, romanos y judíos (Tácito, Josefo, Luciano) es que Jesús fue ejecutado bajo Poncio Pilato. Los verdugos romanos arriesgaban su propia vida si un prisionero sobrevivía. La sura An-Nisa 4:157 dice: «No lo mataron ni lo crucificaron, sino que les pareció así.» La idea de que Alá engañara a los testigos cambiando el rostro de otra persona (a menudo se piensa en Judas) haría de Dios el autor de un engaño religioso mundial durante 600 años. La muerte de Jesús fue profetizada en Isaías 53 siglos antes y confirmada por testigos presenciales que vieron su costado traspasado y salir sangre y agua.',
        keyScriptures: ['Isaiah 53:5', 'John 19:33-35', 'Philippians 2:8'],
        recommendedThinkers: ['Nabeel Qureshi', 'Dr. David Wood', 'Dr. James White'],
      },
      {
        id: 'isl-2',
        worldview: 'islam',
        question: '¿Cómo pueden los cristianos creer en la Trinidad sin caer en el politeísmo (shirk)?',
        shortAnswer: 'La Trinidad enseña un solo Ser (lo que Dios es) en tres Personas (quién es Dios), no tres dioses separados.',
        detailedAnswer: 'El cristianismo es estrictamente monoteísta (Deuteronomio 6:4). Dios es uno en esencia y sustancia, pero existe eternamente en tres personas distintas: el Padre, el Hijo y el Espíritu Santo. La persona describe el «quién»; la naturaleza o el ser, el «qué». Como Dios es amor eternamente (1 Juan 4:8), el amor divino existía antes de la creación entre el Padre y el Hijo. En Jesús, Dios no creó otra deidad; Dios mismo entró en la historia humana para rescatarnos.',
        keyScriptures: ['Matthew 28:19', '2 Corinthians 13:14', 'John 1:1-3, 14'],
        recommendedThinkers: ['Dr. William Lane Craig', 'St. Augustine', 'Timothy Keller'],
      },
      {
        id: 'isl-3',
        worldview: 'islam',
        question: '¿Ha sido alterada la Biblia (tahrif)? ¿Qué tan fiables son los manuscritos?',
        shortAnswer: 'Poseemos más de 5.800 manuscritos griegos del Nuevo Testamento, de pocas décadas después de los originales, con un 99,5 % de coincidencia textual y sin que ninguna doctrina se vea comprometida.',
        detailedAnswer: 'Los Rollos del Mar Muerto, descubiertos en 1947, demostraron que el texto del Antiguo Testamento permaneció idéntico durante mil años. En cuanto al Nuevo Testamento, los papiros más antiguos (como el P52, de hacia el año 125 d. C.) y las primeras traducciones al siríaco, latín y copto confirman que los Evangelios nunca fueron reescritos. Incluso el Corán, en la sura 5:46-47 y la sura 10:94, indica a los creyentes que consulten el Evangelio y la Torá que tenían en el siglo VII, lo que confirma que las Escrituras no se habían perdido.',
        keyScriptures: ['Psalm 119:89', 'Isaiah 40:8', '1 Peter 1:24-25'],
        recommendedThinkers: ['Dr. Daniel Wallace', 'F.F. Bruce', 'Dr. Peter J. Williams'],
      },
      {
        id: 'hin-1',
        worldview: 'hinduism',
        question: '¿En qué se diferencia el Evangelio cristiano del karma, la reencarnación y maya?',
        shortAnswer: 'El karma exige innumerables renacimientos para pagar la propia deuda, sin certeza de salir; el Evangelio ofrece gracia: Jesús pagó toda la deuda una vez para siempre.',
        detailedAnswer: 'En el pensamiento oriental, el karma es un equilibrio cósmico impersonal que requiere innumerables reencarnaciones (samsara) para agotar las consecuencias de vidas pasadas, sin ninguna garantía de liberación (moksha). En cambio, la Biblia enseña que el ser humano está hecho a imagen de Dios, vive una sola vez y luego enfrenta el juicio (Hebreos 9:27). En su misericordia, Dios ofrece gracia (favor inmerecido): Jesucristo llevó nuestros pecados en la cruz para que recibamos perdón inmediato, adopción como hijos de Dios y vida eterna como un regalo, no como un estatus ganado.',
        keyScriptures: ['Hebrews 9:27', 'Ephesians 2:8-9', 'Titus 3:5'],
        recommendedThinkers: ['Ravi Zacharias', 'Dr. Vishal Mangalwadi', 'Sadhu Sundar Singh'],
      },
      {
        id: 'hin-2',
        worldview: 'hinduism',
        question: '¿Es Dios una fuerza cósmica impersonal (Brahman) o un Padre personal y amoroso?',
        shortAnswer: 'El Creador no es una energía indiferente, sino un Ser personal que busca una relación, conoce nuestro nombre y entró en nuestro mundo en Jesús.',
        detailedAnswer: 'El panteísmo identifica a Dios con el universo («todo es uno, y todo es dios»). Pero si Dios es todo, entonces Dios abarca el bien y el mal, el cáncer y la sanidad, la crueldad y la compasión. El Dios de la Biblia es trascendente y personal. Crea por amor, tiene voluntad, desea una relación y se reveló de forma tangible al entrar en la historia humana en Jesucristo para enjugar nuestras lágrimas.',
        keyScriptures: ['John 17:3', 'Psalm 139:1-4', '1 John 4:9-10'],
        recommendedThinkers: ['Dr. L.T. Jeyachandran', 'C.S. Lewis', 'Francis Schaeffer'],
      },
      {
        id: 'jud-1',
        worldview: 'judaism',
        question: '¿Dónde se revela Jesús en las Escrituras hebreas (Tanaj / Antiguo Testamento)?',
        shortAnswer: 'Más de 300 profecías concretas se cumplieron en Jesús, entre ellas Isaías 53, Salmo 22, Daniel 9 y Miqueas 5:2.',
        detailedAnswer: 'Siglos antes de que se inventara la crucifixión romana, el Salmo 22 describía las manos y los pies traspasados y el sorteo de las vestiduras. Isaías 53 describe al Siervo sufriente: «Fue herido por nuestras transgresiones, molido por nuestras iniquidades; el castigo que nos trajo la paz fue sobre él, y por sus heridas fuimos sanados.» Daniel 9:24-26 anunció que el Mesías vendría y sería «cortado» antes de la destrucción del segundo Templo (ocurrida en el año 70 d. C.). Miqueas 5:2 señaló a Belén Efrata como su lugar de nacimiento.',
        keyScriptures: ['Isaiah 53:1-12', 'Psalm 22:1-18', 'Micah 5:2', 'Daniel 9:26'],
        recommendedThinkers: ['Dr. Michael Brown', 'Alfred Edersheim', 'Dr. Mitch Glaser'],
      },
      {
        id: 'jud-2',
        worldview: 'judaism',
        question: '¿Por qué Jesús cumple la Torá en lugar de abolirla?',
        shortAnswer: 'Jesús vino como el Cordero pascual y Sumo Sacerdote definitivo, cumpliendo el sistema de sacrificios e inaugurando el Nuevo Pacto profetizado.',
        detailedAnswer: 'En Jeremías 31:31-34, Dios prometió un Nuevo Pacto (Brit Jadashá) con la casa de Israel. Los sacrificios de animales en el Templo eran sombras que apuntaban al sacrificio único del Mesías. Jesús declaró: «No piensen que he venido a abolir la Ley o los Profetas; no he venido a abolir, sino a cumplir» (Mateo 5:17). En Cristo, judíos y no judíos quedan unidos por la fe en una sola familia de Abraham.',
        keyScriptures: ['Jeremiah 31:31-34', 'Matthew 5:17', 'Romans 11:17-24'],
        recommendedThinkers: ['Dr. Michael Brown', 'Stan Telchin', 'Jonathan Cahn'],
      },
    ],
    // machine-quality draft, not checked by native speaker
    resources: [
      {
        id: 'art-1',
        title: 'La Buena Noticia en 4 capítulos sencillos: creación, caída, redención, restauración',
        category: 'Fundamentos',
        readTime: '4 min de lectura',
        summary: 'La gran historia de la humanidad y por qué Jesús es el puente de regreso a Dios.',
        content: [
          '1. Creación: Dios diseñó con amor un mundo de belleza, orden y dignidad humana, creado para vivir en comunión con él.',
          '2. Caída: la humanidad eligió la autonomía y la rebeldía, rompiendo nuestra relación con Dios y trayendo al mundo muerte espiritual, culpa y quebranto.',
          '3. Redención: incapaces de salvarnos con esfuerzos morales o rituales religiosos, Dios envió a Jesucristo para vivir la vida sin pecado que nosotros no podíamos vivir y morir en nuestro lugar en la cruz.',
          '4. Restauración: por la resurrección corporal de Cristo, todo el que pone su confianza en él es perdonado, adoptado como hijo de Dios y recibe la promesa de una renovación eterna.',
        ],
        scriptureReferences: ['Genesis 1:27', 'Romans 3:23', 'John 3:16', 'Revelation 21:4'],
      },
      {
        id: 'art-2',
        title: 'Salvos por gracia, no por obras: la Buena Noticia radical',
        category: 'Teología',
        readTime: '3 min de lectura',
        summary: 'Toda religión del mundo dice a la humanidad lo que debe HACER; solo el Evangelio anuncia lo que ya fue HECHO.',
        content: [
          'La mayoría de las cosmovisiones presentan una escalera de obras: meditar lo suficiente, cumplir suficientes leyes, realizar suficientes rituales para ganar el favor divino.',
          'El cristianismo es único al anunciar que Dios bajó por la escalera para rescatar a quienes estaban totalmente indefensos.',
          'Como dice Efesios 2:8-9: «Porque por gracia ustedes han sido salvados mediante la fe; esto no procede de ustedes, sino que es el regalo de Dios, no por obras, para que nadie se jacte.»',
          'Las buenas obras son el fruto de la salvación, nunca su raíz.',
        ],
        scriptureReferences: ['Ephesians 2:8-10', 'Romans 5:8', 'Galatians 2:16'],
      },
      {
        id: 'art-3',
        title: 'Guía de fe para migrantes y extranjeros en Suiza',
        category: 'Comunidad',
        readTime: '5 min de lectura',
        summary: 'Consejos prácticos para encontrar comunión, alimento espiritual y comunidad como extranjero o migrante en Suiza.',
        content: [
          'Mudarse a Suiza puede resultar intimidante: cuatro idiomas nacionales, normas locales distintas y estructuras sociales bastante reservadas.',
          'Las comunidades cristianas de Zúrich, Ginebra, Basilea, Berna y el Tesino se cuentan entre los lugares más acogedores para los recién llegados.',
          'Hables alemán, francés, italiano, español, portugués, albanés, serbio, filipino, tamil, búlgaro, chino, japonés, dari o pastún, hay una iglesia local o internacional viva esperando darte la bienvenida.',
          'Usa la sección «Conectar» de esta app para encontrar una iglesia cerca de ti y conocer a otros creyentes.',
        ],
        scriptureReferences: ['Leviticus 19:34', 'Hebrews 10:24-25', 'Colossians 3:11'],
      },
    ],
  },

  // 8. SERBIAN / CROATIAN
  sr: {
    code: 'sr',
    name: 'Serbian / Croatian',
    nativeName: 'Srpski / Hrvatski',
    flag: '🇷🇸',
    welcome: 'Zdravo. Izaberi svoj jezik.',
    nav: {
      home: 'Početna',
      gospelScripture: 'Dobra vest',
      media: 'Video & Mediji',
      apologetics: 'Pitanja Istine',
      resources: 'Resursi',
      churches: 'Zajednice u Švajcarskoj',
      nextSteps: 'Sledeći Koraci',
    },
    hero: {
      subtitle: 'Vera, razum i večna nada',
      description: 'Dobrodošli. Bez obzira odakle dolazite i kojim jezikom govorite: otkrijte poruku Isusa Hrista i promišljene odgovore na životna pitanja.',
      ctaGospel: 'Otkrij Dobru vest',
      ctaApologetics: 'Istraži Istinu',
    },
    gospelMessage: {
      title: 'Suština Dobre vesti',
      subtitle: 'Iz Biblije: 1. Korinćanima 15, stihovi 3 do 5',
      scene1Intro: 'Pozdrav i dobrodošli. Veoma nam je drago što ste ovde da zajedno istražujemo veru i istinu. Bez obzira odakle dolazite, dobrodošli ste.',
      scene2Transition: 'Hajde da na trenutak pogledamo osnovnu poruku Jevanđelja, zapisanu u 1. Korinćanima 15:3–5.',
      scene3ScriptureHeading: '1. Korinćanima 15:3–5',
      scene4Closing: 'Hvala vam na gledanju i čitanju. Slobodno istražite dodatne resurse i odgovore u aplikaciji.',
      scriptureReference: '1. Korinćanima 15:3-5',
      verses: [
        {
          reference: '1. Korinćanima 15:3',
          text: 'Jer vam najpre predadoh što i primih: da Hristos umre za grehe naše po Pismu;',
        },
        {
          reference: '1. Korinćanima 15:4',
          text: 'i da bi pogreben, i da vaskrse treći dan po Pismu;',
        },
        {
          reference: '1. Korinćanima 15:5',
          text: 'i da se javio Kifi, zatim Dvanaestorici.',
        },
      ],
      corePillars: [
        {
          title: 'Hristos je umro za naše grehe',
          description: 'Isus je platio cenu naše krivice da bismo imali mir sa Bogom.',
        },
        {
          title: 'Bio je pogreben',
          description: 'Istorijska činjenica potvrđena od strane rimskih stražara i svedoka.',
        },
        {
          title: 'Vaskrsao je trećeg dana',
          description: 'Pobeda nad smrću koja dokazuje da je Isus Sin Božiji.',
        },
        {
          title: 'Javio se očevicima',
          description: 'Javio se Kifi (Petru) i zatim Dvanaestorici učenika kao živi svedok pobede nad smrću.',
        },
      ],
      faithPrayerTitle: 'Molitva Vere i Predanja',
      faithPrayerText: '„Gospode Isuse, priznajem da sam grešio i da mi je potrebna Tvoja milost. Verujem da si umro na krstu za moje grehe i vaskrsao. Oprosti mi i uđi u moj život kao moj Spasitelj i Gospod. Amin.“',
    },
    mediaSection: {
      title: 'Video Galerija',
      subtitle: 'Video materijali o Jevanđelju i istorijskim dokazima vaskrsenja.',
    },
    apologeticsSection: {
      title: 'Hrišćanska Apologetika',
      subtitle: 'Jasni odgovori na ateizam, islam, hinduizam i judaizam.',
      searchPlaceholder: 'Pretraži pitanje...',
      categories: {
        all: 'Sve teme',
        atheism: 'Ateizam & Nauka',
        islam: 'Islam & Biblija',
        hinduism: 'Hinduizam & Karma',
        judaism: 'Judaizam & Mesija',
      },
    },
    resourceSection: {
      title: 'Duhovni Resursi',
      subtitle: 'Članci za jačanje vere i duhovni rast.',
    },
    // machine-quality draft, not checked by native speaker
    churchSection: {
      title: 'Hrišćanske Zajednice u Švajcarskoj',
      subtitle: 'Pronađite crkvu da upoznate druge vernike i postavite svoja pitanja.',
    },
    nextStepsSection: {
      title: 'Vaši Sledeći Koraci',
      subtitle: 'Započnite hod sa Isusom Hristom.',
      step1Title: '1. Pomolite se i prihvatite Hrista',
      step1Desc: 'Obratite se Bogu iskrenim srcem.',
      step2Title: '2. Čitajte Jevanđelje po Jovanu',
      step2Desc: 'Upoznajte Isusov život i učenja.',
      step3Title: '3. Povežite se sa lokalnom crkvom',
      step3Desc: 'Zajedništvo hrani i podržava vašu veru.',
      step4Title: '4. Podelite nadu sa drugima',
      step4Desc: 'Svedočite o Božijoj ljubevi.',
    },
    // machine-quality draft, not checked by native speaker
    ui: {
      moreVideos: 'Još video snimaka',
      back: 'Nazad',
      videoLibrary: 'Video biblioteka',
      all: 'Sve',
      english: 'Engleski',
      longVideo: 'Dugi video',
      topics: {
        goodnews: 'Dobra vest',
        jesus: 'Isus',
        science: 'Nauka',
        morality: 'Moral',
        suffering: 'Patnja',
        religions: 'Druge religije',
        bible: 'Biblija',
      },
      playVideo: 'Pusti video',
      closeVideo: 'Zatvori video',
      videoLanguage: 'Jezik videa',
      selectLanguage: 'Izaberite jezik aplikacije',
      badgeVideos: 'Video galerija',
      badgeQuestions: 'Hrišćanska apologetika i istina',
      badgeNextSteps: 'Hod u veri',
      clear: 'Obriši',
      expandAll: 'Otvori sve',
      collapseAll: 'Zatvori sve',
      noResults: 'Nijedno pitanje ne odgovara vašoj pretrazi. Probajte drugu temu ili ključnu reč.',
      christianApologetics: 'Hrišćanska apologetika',
      coreProposition: 'Osnovna tvrdnja:',
      defenseHeading: 'Filozofska i teološka odbrana',
      crossReferences: 'Važna mesta u Bibliji',
      thinkers: 'Preporučeni mislioci i naučnici',
      copied: 'Kopirano!',
      copyAnswer: 'Kopiraj ceo odgovor',
      copyText: {
        question: 'Pitanje',
        summary: 'Sažetak',
        answer: 'Detaljan odgovor',
        scriptures: 'Važna mesta u Svetom pismu',
        thinkers: 'Preporučeni apologeti',
      },
      btnPray: 'Izgovorite molitvu prihvatanja',
      btnRead: 'Čitajte Sveto pismo',
      btnConnect: 'Pronađite crkvu',
      btnShare: 'Podelite ovu aplikaciju',
      shareText: 'Otkrijte Dobru vest i odgovore na pitanja vere na 15 jezika.',
      linkCopied: 'Link je kopiran u clipboard!',
      closePrayer: 'Zatvori molitvu',
      prayerHeading: 'Primite Božiji besplatni dar milosti',
      prayerIntro: 'Bog poznaje vaše srce. Molitva nije izgovaranje magičnih reči, već iskren stav pokajanja i poverenja, uz prihvatanje Isusa kao svog Gospoda i Spasitelja.',
      prayedBtn: 'Pomolio/la sam se ovom molitvom svim srcem',
      copy: 'Kopiraj',
      copiedShort: 'Kopirano',
      welcomeFamily: 'Dobro došli u Božiju porodicu!',
      welcomeLuke: 'Luka 15,10 nam govori da je radost pred anđelima Božijim zbog jednog grešnika koji se kaje. Vaše ime je upisano u Knjigu života.',
      whatNext: 'Šta dalje:',
      next1: 'Razgovarajte sa Bogom svakog dana u molitvi, kao sa bliskim prijateljem.',
      next2: 'Čitajte Jevanđelje po Jovanu da biste upoznali Isusa.',
      next3: 'Pronađite lokalnu crkvu koja veruje Bibliji da biste rasli u zajedništvu.',
      continueExploring: 'Nastavi istraživanje',
      readArticle: 'Pročitaj članak',
      closeArticle: 'Zatvori članak',
      scriptureRefs: 'Biblijske reference',
      visitWebsite: 'Poseti sajt',
    },
    // machine-quality draft, not checked by native speaker
    videos: [
      {
        id: 'vid-1',
        youtubeId: 'KE6Y_GPxvSc',
        title: 'Vaskrsenje u 2 minuta!',
        topic: 'goodnews',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-2',
        youtubeId: 'sSQDov6NNp0',
        title: 'Ko je Isus mislio da jeste?',
        topic: 'jesus',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-3',
        youtubeId: 'OxiAikEk2vU',
        title: 'Moralni argument',
        topic: 'morality',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-4',
        youtubeId: '4qhQRMhUK1o',
        title: 'Da li je Isus vaskrsao iz mrtvih? – Prvi deo: Činjenice',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-5',
        youtubeId: '6SbJ4p6WiZE',
        title: 'Da li je Isus vaskrsao iz mrtvih? – Drugi deo: Objašnjenje',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-6',
        youtubeId: 'RRyq6RwzlEM',
        title: 'Kako Isus može biti jedini put?',
        topic: 'religions',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-7',
        youtubeId: '6CulBuMCLg0',
        title: 'Kosmološki kalam argument – Prvi deo: Naučni',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-8',
        youtubeId: 'EE76nwimuT0',
        title: 'Fino podešavanje svemira',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-9',
        youtubeId: 'k64YJYBUFLM',
        title: 'Patnja i zlo: logički problem',
        topic: 'suffering',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-10',
        youtubeId: '6NIB_n8Y66o',
        title: 'God of Wonders (2008) | Dokumentarac | John Whitcomb | Dan Sheedy | Don B. DeYoung',
        topic: 'science',
        source: 'Christian Movies',
        long: true,
      },
      {
        id: 'vid-11',
        youtubeId: '7_CGP-12AE0',
        title: 'Priča o Bibliji: o čemu je reč od početka do kraja',
        topic: 'bible',
        source: 'BibleProject',
      },
    ],
    // machine-quality draft, not checked by native speaker
    apologetics: [
      {
        id: 'ath-1',
        worldview: 'atheism',
        question: 'Kako znamo da Bog postoji? Šta je sa poreklom i finim podešavanjem svemira?',
        shortAnswer: 'Kosmološki kalam argument i fino podešavanje kosmosa pokazuju da je naš svemir imao apsolutni početak i da je podešen sa ekstremnom matematičkom preciznošću.',
        detailedAnswer: 'Savremena astrofizika potvrđuje da su vreme, prostor, materija i energija nastali u Velikom prasku. Sve što počne da postoji ima uzrok koji nadilazi prostor i vreme. Osim toga, osnovne fizičke konstante (gravitaciona konstanta, jaka nuklearna sila, kosmološka konstanta) podešene su na jedan prema 10^120, što je preciznost kao da pogodite metu veličine 2,5 cm na suprotnoj strani vidljivog svemira. Puka slučajnost je matematički neodrživa; namerni kosmički Um ostaje najuverljivije naučno i filozofsko objašnjenje.',
        keyScriptures: ['Genesis 1:1', 'Psalm 19:1', 'Romans 1:20'],
        recommendedThinkers: ['Dr. William Lane Craig', 'Dr. John Lennox', 'Dr. Stephen Meyer'],
      },
      {
        id: 'ath-2',
        worldview: 'atheism',
        question: 'Može li objektivni moral postojati bez Boga?',
        shortAnswer: 'Bez transcendentnog Zakonodavca moralne vrednosti su samo subjektivne društvene sklonosti ili evolutivni instinkti stada.',
        detailedAnswer: 'Ako je naturalistički ateizam istinit, moral je samo evolutivni mehanizam za opstanak gena i nijedna objektivna moralna dužnost nikoga ne obavezuje. Pa ipak, svaki iskren čovek priznaje da su genocid, mučenje nevinih ili tlačenje zaista, objektivno zli, a ne samo društveno nepopularni. Objektivne moralne vrednosti i dužnosti pretpostavljaju apsolutno transcendentno merilo dobra, koje hrišćanska vera prepoznaje u Božijem karakteru (kako je to čuveno izrazio C.S. Lewis u knjizi „Puko hrišćanstvo“).',
        keyScriptures: ['Romans 2:14-15', 'Micah 6:8', 'Matthew 22:37-40'],
        recommendedThinkers: ['C.S. Lewis', 'Dr. Frank Turek', 'Dr. Paul Copan'],
      },
      {
        id: 'ath-3',
        worldview: 'atheism',
        question: 'Koji istorijski dokazi podržavaju telesno vaskrsenje Isusa?',
        shortAnswer: 'Kritički istoričari priznaju ključne činjenice: Isus je umro na krstu, grob je bio prazan, skeptici su doživeli neočekivano obraćenje, a rana Crkva je brzo rasla u Jerusalimu.',
        detailedAnswer: 'Prema pristupu „minimalnih činjenica“, koji prihvataju i skeptični istoričari: (1) Isus je umro rimskim raspećem, (2) sahranjen je u poznatom grobu, (3) žene su zatekle prazan grob, što nijedan autor iz 1. veka koji izmišlja mit ne bi smislio, (4) skeptici kao što su Jakov (Isusov brat) i Savle iz Tarsa (progonitelj) iznenada su se promenili nakon susreta sa vaskrslim Isusom i (5) učenici su bili spremni da trpe mučenje i mučeništvo. Ljudi umiru za nešto što greškom smatraju istinitim, ali niko ne umire za nešto što je svesno izmislio.',
        keyScriptures: ['1 Corinthians 15:3-8', 'Luke 24:36-43', 'Acts 2:22-32'],
        recommendedThinkers: ['Dr. Gary Habermas', 'N.T. Wright', 'Lee Strobel'],
      },
      {
        id: 'isl-1',
        worldview: 'islam',
        question: 'Da li je Isus umro na krstu ili je neko drugi stavljen na njegovo mesto?',
        shortAnswer: 'Jednoglasni istorijski dokazi iz 1. veka, medicinske analize i rimski vojni zapisi potvrđuju da je Isus umro na krstu, suprotno suri 4:157, napisanoj 600 godina kasnije.',
        detailedAnswer: 'Saglasnost hrišćanskih, rimskih i jevrejskih istoričara (Tacit, Josif Flavije, Lukijan) jeste da je Isus pogubljen pod Pontijem Pilatom. Rimski dželati su i sami rizikovali smrt ako bi zatvorenik preživeo. Sura An-Nisa 4:157 kaže: „Nisu ga ubili niti razapeli, već im se samo tako učinilo.“ Zamisao da je Alah prevario posmatrače promenivši lice druge osobe (često se misli na Judu) učinila bi Boga tvorcem svetske verske obmane koja traje 600 godina. Isusova smrt bila je prorečena u Isaiji 53 vekovima ranije i potvrđena od očevidaca koji su videli njegov probodeni bok iz kog su potekli krv i voda.',
        keyScriptures: ['Isaiah 53:5', 'John 19:33-35', 'Philippians 2:8'],
        recommendedThinkers: ['Nabeel Qureshi', 'Dr. David Wood', 'Dr. James White'],
      },
      {
        id: 'isl-2',
        worldview: 'islam',
        question: 'Kako hrišćani mogu verovati u Trojstvo a da ne upadnu u mnogobožtvo (širk)?',
        shortAnswer: 'Trojstvo uči o jednom Biću (šta je Bog) u tri Osobe (ko je Bog), a ne o tri odvojena boga.',
        detailedAnswer: 'Hrišćanstvo je strogo monoteističko (Ponovljeni zakon 6,4). Bog je jedan po biti i suštini, ali večno postoji u tri različite osobe: Otac, Sin i Sveti Duh. Osoba opisuje „ko“, a priroda ili biće opisuje „šta“. Pošto je Bog večno ljubav (1. Jovanova 4,8), božanska ljubav je postojala pre stvaranja između Oca i Sina. U Isusu Bog nije stvorio neko drugo božanstvo; sam Bog je ušao u ljudsku istoriju da nas spase.',
        keyScriptures: ['Matthew 28:19', '2 Corinthians 13:14', 'John 1:1-3, 14'],
        recommendedThinkers: ['Dr. William Lane Craig', 'St. Augustine', 'Timothy Keller'],
      },
      {
        id: 'isl-3',
        worldview: 'islam',
        question: 'Da li je Biblija izmenjena (tahrif)? Koliko su pouzdani rukopisi?',
        shortAnswer: 'Imamo preko 5.800 grčkih rukopisa Novog zaveta iz vremena nekoliko decenija posle originala, sa 99,5% slaganja teksta i bez ugrožene ijedne doktrine.',
        detailedAnswer: 'Svici sa Mrtvog mora, otkriveni 1947, pokazali su da je tekst Starog zaveta ostao isti tokom hiljadu godina. Za Novi zavet, rani papirusi (kao P52 iz oko 125. godine) i rani prevodi na sirijski, latinski i koptski potvrđuju da Jevanđelja nikada nisu prepisivana iznova. Čak i Kuran u suri 5:46-47 i suri 10:94 upućuje vernike da se posavetuju sa Jevanđeljem i Tevratom koje su imali u 7. veku, što potvrđuje da Sveto pismo nije bilo izgubljeno.',
        keyScriptures: ['Psalm 119:89', 'Isaiah 40:8', '1 Peter 1:24-25'],
        recommendedThinkers: ['Dr. Daniel Wallace', 'F.F. Bruce', 'Dr. Peter J. Williams'],
      },
      {
        id: 'hin-1',
        worldview: 'hinduism',
        question: 'Po čemu se hrišćansko Jevanđelje razlikuje od karme, reinkarnacije i maje?',
        shortAnswer: 'Karma zahteva beskrajna ponovna rođenja da bi se platio sopstveni dug, bez sigurnosti da ćete izaći; Jevanđelje nudi milost: Isus je platio ceo dug jednom za svagda.',
        detailedAnswer: 'U istočnjačkoj misli karma je bezlična kosmička ravnoteža koja traži bezbroj reinkarnacija (samsara) da bi se iscrpele posledice prethodnih života, bez garancije oslobođenja (moksa). Biblija, naprotiv, uči da je čovek stvoren na sliku Božiju, da živi jednom i da potom staje pred sud (Jevrejima 9,27). U svojoj milosti Bog nudi blagodat (nezaslužena naklonost): Isus Hrist je poneo naše grehove na krstu da bismo dobili trenutni oproštaj, usinjenje kao deca Božija i večni život kao dar, a ne kao zarađen status.',
        keyScriptures: ['Hebrews 9:27', 'Ephesians 2:8-9', 'Titus 3:5'],
        recommendedThinkers: ['Ravi Zacharias', 'Dr. Vishal Mangalwadi', 'Sadhu Sundar Singh'],
      },
      {
        id: 'hin-2',
        worldview: 'hinduism',
        question: 'Da li je Bog bezlična kosmička sila (Brahman) ili lični Otac pun ljubavi?',
        shortAnswer: 'Stvoritelj nije ravnodušna energija, već lično Biće koje traži odnos, zna naše ime i ušlo je u naš svet u Isusu.',
        detailedAnswer: 'Panteizam poistovećuje Boga sa svemirom („sve je jedno i sve je bog“). Ali ako je Bog sve, onda Bog obuhvata i dobro i zlo, rak i isceljenje, okrutnost i saosećanje. Bog Biblije je uzvišen i lični. On stvara iz ljubavi, ima volju, želi odnos i konkretno se otkrio ulaskom u ljudsku istoriju u Isusu Hristu da obriše naše suze.',
        keyScriptures: ['John 17:3', 'Psalm 139:1-4', '1 John 4:9-10'],
        recommendedThinkers: ['Dr. L.T. Jeyachandran', 'C.S. Lewis', 'Francis Schaeffer'],
      },
      {
        id: 'jud-1',
        worldview: 'judaism',
        question: 'Gde se Isus otkriva u jevrejskim spisima (Tanah / Stari zavet)?',
        shortAnswer: 'Preko 300 konkretnih proročanstava ispunilo se u Isusu, uključujući Isaiju 53, Psalam 22, Danila 9 i Miheja 5,2.',
        detailedAnswer: 'Vekovima pre nego što je rimsko raspeće izmišljeno, Psalam 22 opisao je probodene ruke i noge i bacanje kocke za odeću. Isaija 53 opisuje Slugu koji pati: „On je proboden zbog naših prestupa, satrven zbog naših bezakonja; kazna koja nam donosi mir bila je na njemu, i njegovim ranama smo isceljeni.“ Danilo 9,24-26 je predskazao da će Mesija doći i biti „odsečen“ pre razaranja drugog Hrama (do kog je došlo 70. godine). Mihej 5,2 imenuje Vitlejem Efratu kao njegovo rodno mesto.',
        keyScriptures: ['Isaiah 53:1-12', 'Psalm 22:1-18', 'Micah 5:2', 'Daniel 9:26'],
        recommendedThinkers: ['Dr. Michael Brown', 'Alfred Edersheim', 'Dr. Mitch Glaser'],
      },
      {
        id: 'jud-2',
        worldview: 'judaism',
        question: 'Zašto Isus ispunjava Toru, a ne ukida je?',
        shortAnswer: 'Isus je došao kao konačno pashalno Jagnje i Prvosveštenik, ispunivši sistem žrtava i uspostavivši proročki najavljeni Novi savez.',
        detailedAnswer: 'U Jeremiji 31,31-34 Bog je obećao Novi savez (Brit Hadaša) sa domom Izrailjevim. Životinjske žrtve u Hramu bile su senke koje su upućivale na jedinstvenu žrtvu Mesije. Isus je rekao: „Ne mislite da sam došao da ukinem Zakon ili Proroke; nisam došao da ukinem, nego da ispunim“ (Matej 5,17). U Hristu su Jevreji i neznabošci verom sjedinjeni u jednu Avraamovu porodicu.',
        keyScriptures: ['Jeremiah 31:31-34', 'Matthew 5:17', 'Romans 11:17-24'],
        recommendedThinkers: ['Dr. Michael Brown', 'Stan Telchin', 'Jonathan Cahn'],
      },
    ],
    // machine-quality draft, not checked by native speaker
    resources: [
      {
        id: 'art-1',
        title: 'Dobra vest u 4 jednostavna poglavlja: stvaranje, pad, otkupljenje, obnova',
        category: 'Osnove',
        readTime: '4 min čitanja',
        summary: 'Velika priča o čovečanstvu i zašto je Isus most nazad ka Bogu.',
        content: [
          '1. Stvaranje: Bog je s ljubavlju osmislio svet lepote, reda i ljudskog dostojanstva, stvoren za zajedništvo sa Njim.',
          '2. Pad: Čovečanstvo je izabralo samovolju i pobunu, slomilo naš odnos sa Bogom i unelo u svet duhovnu smrt, krivicu i slomljenost.',
          '3. Otkupljenje: Pošto sami sebe ne možemo spasti moralnim naporima ili verskim obredima, Bog je poslao Isusa Hrista da proživi bezgrešan život koji mi nismo mogli i da umre umesto nas na krstu.',
          '4. Obnova: Zahvaljujući telesnom vaskrsenju Hristovom, svako ko mu poveruje biva oprošten, usvojen kao dete Božije i obećano mu je večno obnovljenje.',
        ],
        scriptureReferences: ['Genesis 1:27', 'Romans 3:23', 'John 3:16', 'Revelation 21:4'],
      },
      {
        id: 'art-2',
        title: 'Spaseni milošću, a ne delima: radikalna Dobra vest',
        category: 'Teologija',
        readTime: '3 min čitanja',
        summary: 'Svaka svetska religija govori ljudima šta moraju da URADE; samo Jevanđelje objavljuje šta je već URAĐENO.',
        content: [
          'Većina pogleda na svet nudi lestvicu dela: dovoljno meditirati, poštovati dovoljno zakona, izvršiti dovoljno obreda da bi se zaslužila božanska naklonost.',
          'Hrišćanstvo je jedinstveno jer objavljuje da se Bog spustio niz lestvicu da spase one koji su bili potpuno bespomoćni.',
          'Kako kaže Efescima 2,8-9: „Jer ste milošću spaseni kroz veru, i to nije od vas, Božiji je dar; ne od dela, da se niko ne pohvali.“',
          'Dobra dela su plod spasenja, nikada njegov koren.',
        ],
        scriptureReferences: ['Ephesians 2:8-10', 'Romans 5:8', 'Galatians 2:16'],
      },
      {
        id: 'art-3',
        title: 'Vodič kroz veru za migrante i strance u Švajcarskoj',
        category: 'Zajednica',
        readTime: '5 min čitanja',
        summary: 'Praktični saveti kako da pronađete zajedništvo, duhovnu hranu i zajednicu kao stranac ili migrant u Švajcarskoj.',
        content: [
          'Useljenje u Švajcarsku može delovati zastrašujuće: četiri državna jezika, različita lokalna pravila i prilično povučene društvene strukture.',
          'Hrišćanske zajednice u Cirihu, Ženevi, Bazelu, Bernu i Tičinu spadaju među najgostoljubivija mesta za pridošlice.',
          'Bilo da govorite nemački, francuski, italijanski, španski, portugalski, albanski, srpski, filipinski, tamilski, bugarski, kineski, japanski, dari ili paštu, postoji živa lokalna ili međunarodna crkva koja jedva čeka da vas dočeka.',
          'Koristite odeljak „Poveži se“ u ovoj aplikaciji da pronađete crkvu u svojoj blizini i upoznate druge vernike.',
        ],
        scriptureReferences: ['Leviticus 19:34', 'Hebrews 10:24-25', 'Colossians 3:11'],
      },
    ],
  },

  // 9. FILIPINO / TAGALOG
  fil: {
    code: 'fil',
    name: 'Filipino',
    nativeName: 'Filipino',
    flag: '🇵🇭',
    welcome: 'Kumusta! Piliin ang language mo.',
    // Siggi's decision: the menu labels stay in English in Filipino (same words as the English menu)
    nav: {
      home: 'Home',
      gospelScripture: 'Good News',
      media: 'Watch',
      apologetics: 'Questions',
      resources: 'Explore further',
      churches: 'Connect',
      nextSteps: 'Your next steps',
    },
    hero: {
      subtitle: 'Faith, katotohanan, at pag-asang hindi kumukupas',
      description: 'Welcome! Saan ka man galing at anuman ang language mo, tuklasin ang Good News ni Jesus at ang mga malinaw na sagot sa mahahalagang tanong sa buhay.',
      ctaGospel: 'Tuklasin ang Good News',
      ctaApologetics: 'Tingnan ang mga tanong',
    },
    // NEEDS PROOFREAD (Lam): the 3 Bible verses (1 Mga Taga-Corinto 15:3-5) are the exact MBB05 text (Magandang Balita Biblia 2005, the version of the Read-scriptures link), copied from bible.com; pillar 4 now says Pedro. PROOFREAD DOUBT: the prayer text was not changed; pillar 2 says 'mga disipulo' while EN says Roman soldiers and DE says guards + eyewitnesses
    gospelMessage: {
      title: 'Ang puso ng Good News',
      subtitle: 'Mula sa Bible: 1 Mga Taga-Corinto kabanata 15, talata 3 hanggang 5',
      scene1Intro: 'Kumusta at welcome! Masaya kami na nandito ka para sama-samang tuklasin ang faith at katotohanan. Saan ka man galing at anuman ang language mo, welcome ka rito.',
      scene2Transition: 'Tingnan natin ang pinakaimportanteng mensahe ng Good News, na nasa Bible sa 1 Mga Taga-Corinto kabanata 15, talata 3 hanggang 5.',
      scene3ScriptureHeading: '1 Mga Taga-Corinto 15:3–5',
      scene4Closing: 'Salamat sa panonood at pagbabasa. Libre kang mag-explore ng iba pang sagot at resources dito sa app.',
      scriptureReference: '1 Mga Taga-Corinto 15:3-5',
      verses: [
        {
          reference: '1 Mga Taga-Corinto 15:3',
          text: "Sapagkat ibinigay ko sa inyo itong pinakamahalagang katuruan na tinanggap ko rin: si Cristo'y namatay dahil sa ating mga kasalanan, bilang katuparan sa sinasabi sa Kasulatan;",
        },
        {
          reference: '1 Mga Taga-Corinto 15:4',
          text: 'inilibing siya at muling nabuhay sa ikatlong araw, ayon din sa Kasulatan;',
        },
        {
          reference: '1 Mga Taga-Corinto 15:5',
          text: "at siya'y nagpakita kay Pedro, at saka sa Labindalawa.",
        },
      ],
      corePillars: [
        {
          title: 'Namatay si Cristo para sa mga kasalanan natin',
          description: 'Binayaran ni Jesus ang parusa sa kasalanan natin para magkaroon tayo ng peace at maging ayos ulit sa Diyos.',
        },
        {
          title: 'Inilibing Siya',
          description: 'Totoong pangyayari ito sa history, na nasaksihan ng mga sundalong Romano at ng mga disipulo.',
        },
        {
          title: 'Muling nabuhay sa ikatlong araw',
          description: 'Natalo Niya ang kamatayan, at pinatutunayan nito na si Jesus ang Anak ng Diyos.',
        },
        {
          title: 'Nagpakita Siya sa mga saksi',
          description: 'Nagpakita Siya kay Pedro at sa Labindalawa. Ito ang patunay ng Kanyang muling pagkabuhay.',
        },
      ],
      faithPrayerTitle: 'Prayer of Faith at Pagtanggap',
      faithPrayerText: '“Panginoong Jesus, inaamin ko po na ako ay nagkasala at nangangailangan ng Iyong biyaya. Naniniwala ako na Ikaw ay namatay sa krus para sa aking mga kasalanan at muling nabuhay. Patawarin Mo po ako at pumasok Ka sa aking buhay bilang aking Tagapagligtas at Panginoon. Amen.”',
    },
    mediaSection: {
      title: 'Mga Video',
      subtitle: 'Mga short video na tutulong sa iyong tuklasin ang Good News at mga tanong tungkol sa faith.',
    },
    apologeticsSection: {
      title: 'Mga tanong tungkol sa faith',
      subtitle: 'Basahin ang mga sagot sa mga karaniwang tanong tungkol sa Atheism, Islam, Hinduism, at Judaism, mula sa pananaw ng mga Christian.',
      searchPlaceholder: 'Maghanap ng tanong (hal. Resurrection, Quran, Morality)...',
      categories: {
        all: 'Lahat ng topic',
        atheism: 'Atheism at Science',
        islam: 'Islam at Bible',
        hinduism: 'Hinduism at Karma',
        judaism: 'Judaism at Messiah',
      },
    },
    resourceSection: {
      title: 'Mga resources para sa faith',
      subtitle: 'Mga article na tutulong para mas maintindihan mo ang Salita ng Diyos.',
    },
    churchSection: {
      title: 'Maghanap ng church',
      subtitle: 'Maghanap ng church para makilala ang ibang believers at maitanong ang mga gusto mong itanong.',
    },
    nextStepsSection: {
      title: 'Next steps mo',
      subtitle: 'Simulan ang personal na journey mo kasama ang Diyos.',
      step1Title: '1. Magdasal at tanggapin si Cristo',
      step1Desc: 'Makipag-usap sa Diyos nang taos-puso at tanggapin ang Kanyang libreng grace.',
      step2Title: '2. Basahin ang Gospel of John',
      step2Desc: 'Simulan sa pang-apat na Gospel sa New Testament para makilala si Jesus.',
      step3Title: '3. Sumali sa local church',
      step3Desc: 'Ang fellowship ng ibang believers ay nagbibigay ng lakas at gabay.',
      step4Title: '4. I-share ang pag-asa mo',
      step4Desc: 'Ikuwento sa pamilya at mga kaibigan ang ginawa ng Diyos sa buhay mo.',
    },
    ui: {
      moreVideos: 'Iba pang video',
      back: 'Back',
      videoLibrary: 'Video library',
      all: 'Lahat',
      english: 'English',
      longVideo: 'Mahabang video',
      topics: {
        goodnews: 'Magandang Balita',
        jesus: 'Jesus',
        science: 'Science',
        morality: 'Morality',
        suffering: 'Pagdurusa',
        religions: 'Ibang religion',
        bible: 'Bible',
      },
      playVideo: 'I-play ang video',
      closeVideo: 'Isara ang video',
      videoLanguage: 'Language ng video',
      selectLanguage: 'Piliin ang language ng app',
      badgeVideos: 'Mga video',
      badgeQuestions: 'Mga tanong tungkol sa faith',
      badgeNextSteps: 'Journey sa faith',
      clear: 'Burahin',
      expandAll: 'Buksan lahat',
      collapseAll: 'Isara lahat',
      noResults: 'Walang tanong na tumutugma sa search mo. Subukan ang ibang topic o keyword.',
      christianApologetics: 'Christian apologetics',
      coreProposition: 'Pangunahing punto:',
      defenseHeading: 'Philosophical at theological na paliwanag',
      crossReferences: 'Mahahalagang talata sa Bible',
      thinkers: 'Mga recommended na thinker at scholar',
      copied: 'Na-copy na!',
      copyAnswer: 'I-copy ang buong sagot',
      copyText: {
        question: 'Tanong',
        summary: 'Buod',
        answer: 'Detalyadong sagot',
        scriptures: 'Mahahalagang talata',
        thinkers: 'Mga recommended na apologist',
      },
      btnPray: 'Magdasal ng acceptance prayer',
      btnRead: 'Basahin ang Bible',
      btnConnect: 'Maghanap ng church',
      btnShare: 'I-share ang app',
      shareText: 'Alamin ang Good News at mga sagot sa mga tanong tungkol sa faith, sa 15 languages.',
      linkCopied: 'Na-copy na ang link!',
      closePrayer: 'Isara ang prayer',
      prayerHeading: 'Tanggapin ang libreng regalo ng grace ng Diyos',
      prayerIntro: 'Kilala ng Diyos ang puso mo. Hindi magic words ang prayer; ito ay tapat na pagsisisi, tiwala, at pagtanggap kay Jesus bilang Lord at Savior mo.',
      prayedBtn: 'Taos-puso kong dinasal ang prayer na ito',
      copy: 'I-copy',
      copiedShort: 'Na-copy',
      welcomeFamily: 'Welcome sa pamilya ng Diyos!',
      welcomeLuke: 'Sinasabi sa Lucas 15:10 na may saya sa harap ng mga anghel ng Diyos kapag may isang makasalanang nagsisisi. Nakasulat ang pangalan mo sa Book of Life.',
      whatNext: 'Ano ang susunod:',
      next1: 'Makipag-usap sa Diyos araw-araw sa prayer, parang sa isang close friend.',
      next2: 'Basahin ang Gospel of John para makilala si Jesus.',
      next3: 'Maghanap ng local church na naniniwala sa Bible para lumago sa fellowship.',
      continueExploring: 'Ituloy ang pag-explore',
      readArticle: 'Basahin ang article',
      closeArticle: 'Isara ang article',
      scriptureRefs: 'Mga kaugnay na talata sa Bible',
      visitWebsite: 'Bisitahin ang website',
    },
    videos: [
      {
        id: 'vid-1',
        youtubeId: 'KE6Y_GPxvSc',
        title: 'Ang Muling Pagkabuhay, Ipinaliwanag sa 2 Minuto!',
        topic: 'goodnews',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-2',
        youtubeId: 'sSQDov6NNp0',
        title: 'Sino ang Tingin ni Jesus sa Sarili Niya?',
        topic: 'jesus',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-3',
        youtubeId: 'OxiAikEk2vU',
        title: 'Ang Moral Argument',
        topic: 'morality',
        source: 'drcraigvideos',
        featured: true,
      },
      {
        id: 'vid-4',
        youtubeId: '4qhQRMhUK1o',
        title: 'Muling Nabuhay ba si Jesus? – Part 1: Ang mga Facts',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-5',
        youtubeId: '6SbJ4p6WiZE',
        title: 'Muling Nabuhay ba si Jesus? – Part 2: Ang Paliwanag',
        topic: 'goodnews',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-6',
        youtubeId: 'RRyq6RwzlEM',
        title: 'Paano Puwedeng Maging Nag-iisang Daan si Jesus?',
        topic: 'religions',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-7',
        youtubeId: '6CulBuMCLg0',
        title: 'Ang Kalam Cosmological Argument – Part 1: Scientific',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-8',
        youtubeId: 'EE76nwimuT0',
        title: 'Ang Fine-Tuning ng Universe',
        topic: 'science',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-9',
        youtubeId: 'k64YJYBUFLM',
        title: 'Pagdurusa at Kasamaan: Ang Logical Problem',
        topic: 'suffering',
        source: 'drcraigvideos',
      },
      {
        id: 'vid-10',
        youtubeId: '6NIB_n8Y66o',
        title: 'God of Wonders (2008) | Dokumentaryo | John Whitcomb | Dan Sheedy | Don B. DeYoung',
        topic: 'science',
        source: 'Christian Movies',
        long: true,
      },
      {
        id: 'vid-11',
        youtubeId: '7_CGP-12AE0',
        title: 'Ang Kuwento ng Bible: Tungkol Saan Ito, Mula Simula Hanggang Wakas',
        topic: 'bible',
        source: 'BibleProject',
      },
    ],
    // PROOFREAD DOUBT (Lam): jud-1 uses 'pagsasapalaran' (casting lots), a deep Filipino word, left as is because it is close to the Psalm 22 wording
    apologetics: [
      {
        id: 'ath-1',
        worldview: 'atheism',
        question: 'Paano natin nalalaman na may Diyos? Paano naman ang pinagmulan at fine-tuning ng universe?',
        shortAnswer: 'Ang Kalam Cosmological Argument at ang fine-tuning ng cosmos ay nagpapakitang may ganap na simula ang universe natin at napakatumpak ng pagkakaayos nito.',
        detailedAnswer: 'Kinukumpirma ng modernong astrophysics na ang oras, espasyo, matter, at energy ay nagsimula sa Big Bang. Lahat ng nagsisimulang umiral ay may sanhi na nasa labas ng espasyo at oras. Bukod dito, ang mga pangunahing physical constants (ang gravitational constant, ang strong nuclear force, ang cosmological constant) ay naka-set sa 1 sa 10^120. Parang natamaan mo ang isang 2.5 cm na target sa kabilang dulo ng buong observable universe. Hindi kapani-paniwala sa math na basta swerte lang; ang isang Cosmic Mind na may layunin pa rin ang pinakamakatwirang paliwanag sa science at philosophy.',
        keyScriptures: ['Genesis 1:1', 'Psalm 19:1', 'Romans 1:20'],
        recommendedThinkers: ['Dr. William Lane Craig', 'Dr. John Lennox', 'Dr. Stephen Meyer'],
      },
      {
        id: 'ath-2',
        worldview: 'atheism',
        question: 'Puwede bang may objective na moralidad kahit walang Diyos?',
        shortAnswer: 'Kung walang Lawgiver na higit sa lahat, ang moral values ay opinyon lang ng lipunan o instinct ng grupo mula sa evolution.',
        detailedAnswer: 'Kung totoo ang naturalistic atheism, ang moralidad ay mekanismo lang ng evolution para mabuhay ang genes, at walang objective na moral na tungkulin na sumasaklaw sa kahit sino. Pero alam ng bawat tapat na tao na ang genocide, pagpapahirap sa mga inosente, at pang-aapi ay talagang masama, hindi lang "hindi uso". Ang objective na moral values at tungkulin ay nangangailangan ng ganap na pamantayan ng kabutihan na higit sa tao. Nakikita ng Christian faith ang pamantayang ito sa katangian ng Diyos (gaya ng ipinaliwanag ni C.S. Lewis sa Mere Christianity).',
        keyScriptures: ['Romans 2:14-15', 'Micah 6:8', 'Matthew 22:37-40'],
        recommendedThinkers: ['C.S. Lewis', 'Dr. Frank Turek', 'Dr. Paul Copan'],
      },
      {
        id: 'ath-3',
        worldview: 'atheism',
        question: 'Ano ang historical evidence para sa physical na muling pagkabuhay ni Jesus?',
        shortAnswer: 'Kinikilala ng mga kritikal na historian ang mga pangunahing facts: namatay si Jesus sa krus, walang laman ang libingan, may mga skeptic na biglang nagbago, at mabilis na lumago ang unang church sa Jerusalem.',
        detailedAnswer: 'Ayon sa "Minimal Facts" na tinatanggap kahit ng mga skeptical na historian: (1) namatay si Jesus sa Roman crucifixion, (2) inilibing Siya sa kilalang libingan, (3) walang laman ang libingan nang makita ng mga babae, na hindi iimbentuhin ng sinumang manunulat noong 1st century kung gawa-gawang mito lang iyon, (4) ang mga skeptic gaya ni Santiago (kapatid ni Jesus) at ni Saulo ng Tarso (ang mang-uusig) ay biglang nagbago nang makita nila ang muling nabuhay na Jesus, at (5) handa ang mga disipulo na magdusa at mamatay para dito. Maaaring mamatay ang tao para sa pinaniniwalaan niyang totoo kahit mali siya, pero walang namamatay para sa bagay na alam niyang imbento lang niya.',
        keyScriptures: ['1 Corinthians 15:3-8', 'Luke 24:36-43', 'Acts 2:22-32'],
        recommendedThinkers: ['Dr. Gary Habermas', 'N.T. Wright', 'Lee Strobel'],
      },
      {
        id: 'isl-1',
        worldview: 'islam',
        question: 'Namatay ba si Jesus sa krus, o may ibang pinalit sa Kanya?',
        shortAnswer: 'Ang pagkakaisa ng historical evidence noong 1st century, medical analysis, at mga Roman military records ay nagpapatunay na namatay si Jesus sa krus, taliwas sa Surah 4:157 na isinulat 600 taon pagkatapos nito.',
        detailedAnswer: 'Nagkakaisa ang mga Christian, Roman, at Jewish na historian (Tacitus, Josephus, Lucian) na pinatay si Jesus sa ilalim ni Poncio Pilato. Parurusahan din ng kamatayan ang mga Roman executioner kung may preso na nabuhay. Sinasabi ng Surah An-Nisa 4:157: "Hindi nila siya pinatay at hindi nila siya ipinako sa krus, kundi ganoon ang itsura sa kanila." Kung niloko ni Allah ang mga nakakita sa pamamagitan ng pagpapalit ng mukha ng ibang tao (madalas sinasabing si Judas), ang Diyos ang magiging may gawa ng pandaigdigang panlilinlang sa relihiyon na tumagal ng 600 taon. Ang kamatayan ni Jesus ay hinulaan na sa Isaias 53 daan-daang taon bago ito nangyari, at kinumpirma ito ng mga saksi na nakakita nang sibatin ang tagiliran Niya at lumabas ang dugo at tubig.',
        keyScriptures: ['Isaiah 53:5', 'John 19:33-35', 'Philippians 2:8'],
        recommendedThinkers: ['Nabeel Qureshi', 'Dr. David Wood', 'Dr. James White'],
      },
      {
        id: 'isl-2',
        worldview: 'islam',
        question: 'Paano makapaniwala ang mga Christian sa Trinity nang hindi nagiging polytheism (Shirk)?',
        shortAnswer: 'Itinuturo ng Trinity na iisang Being (kung ano ang Diyos) sa tatlong Persons (kung sino ang Diyos), hindi tatlong magkakahiwalay na diyos.',
        detailedAnswer: 'Mahigpit na monotheistic ang Christianity (Deuteronomio 6:4). Iisa ang Diyos sa essence at substance, pero umiiral Siya mula pa sa eternity sa tatlong magkakaibang persons: ang Ama, ang Anak, at ang Banal na Espiritu. Ang "person" ay sumasagot sa "sino", at ang nature o being ay sa "ano". Dahil ang Diyos ay pag-ibig mula pa sa eternity (1 Juan 4:8), umiiral na ang pag-ibig ng Diyos bago pa ang creation, sa pagitan ng Ama at ng Anak. Kay Jesus, hindi lumikha ang Diyos ng ibang diyos; ang Diyos mismo ang pumasok sa history ng tao para iligtas tayo.',
        keyScriptures: ['Matthew 28:19', '2 Corinthians 13:14', 'John 1:1-3, 14'],
        recommendedThinkers: ['Dr. William Lane Craig', 'St. Augustine', 'Timothy Keller'],
      },
      {
        id: 'isl-3',
        worldview: 'islam',
        question: 'Binago ba ang Bible (Tahrif)? Gaano ka-reliable ang mga manuscript?',
        shortAnswer: 'Mayroon tayong mahigit 5,800 Greek manuscripts ng New Testament na isinulat ilang dekada lang pagkatapos ng orihinal. 99.5% ang pagkakapareho ng text, at walang doktrinang naapektuhan.',
        detailedAnswer: 'Ipinakita ng Dead Sea Scrolls na nakita noong 1947 na hindi nagbago ang text ng Old Testament sa loob ng 1,000 taon. Para sa New Testament, kinukumpirma ng mga unang papyrus (gaya ng P52, mga 125 AD) at ng mga unang translation sa Syriac, Latin, at Coptic na hindi kailanman isinulat muli ang mga Gospel. Maging ang Quran, sa Surah 5:46-47 at Surah 10:94, ay nagsasabi sa mga believer na sumangguni sa Gospel at Torah na hawak nila noong 7th century, na nagpapatunay na hindi nawala ang Scriptures.',
        keyScriptures: ['Psalm 119:89', 'Isaiah 40:8', '1 Peter 1:24-25'],
        recommendedThinkers: ['Dr. Daniel Wallace', 'F.F. Bruce', 'Dr. Peter J. Williams'],
      },
      {
        id: 'hin-1',
        worldview: 'hinduism',
        question: 'Paano naiiba ang Christian Gospel sa Karma, Reincarnation, at Maya?',
        shortAnswer: 'Kailangan ng Karma ng walang katapusang reincarnation para mabayaran ang sariling utang, at walang kasiguruhan na makakalaya. Ang Gospel naman ay nagbibigay ng Grace: binayaran na ni Jesus ang buong utang, minsan para sa lahat.',
        detailedAnswer: 'Sa Eastern thought, ang Karma ay impersonal na cosmic balance na nangangailangan ng napakaraming reincarnation (Samsara) para maubos ang epekto ng mga nakaraang buhay, at walang kasiguruhan ng kalayaan (Moksha). Ibang-iba ang turo ng Bible: nilikha ang tao ayon sa larawan ng Diyos, minsan lang mabubuhay, at haharap pagkatapos sa paghuhukom (Hebreo 9:27). Dahil sa awa ng Diyos, nagbibigay Siya ng Grace (di-karapat-dapat na pabor): pinasan ni Jesus ang mga kasalanan natin sa krus para tumanggap tayo ng agarang kapatawaran, maging anak ng Diyos, at magkaroon ng buhay na walang hanggan bilang libreng regalo, hindi bilang bagay na pinaghirapan.',
        keyScriptures: ['Hebrews 9:27', 'Ephesians 2:8-9', 'Titus 3:5'],
        recommendedThinkers: ['Ravi Zacharias', 'Dr. Vishal Mangalwadi', 'Sadhu Sundar Singh'],
      },
      {
        id: 'hin-2',
        worldview: 'hinduism',
        question: 'Ang Diyos ba ay impersonal na cosmic force (Brahman) o isang personal at mapagmahal na Ama?',
        shortAnswer: 'Ang Lumikha ay hindi malamig na energy, kundi isang personal na Being na gustong magkaroon ng relationship sa atin, kilala ang pangalan natin, at pumasok sa mundo natin kay Jesus.',
        detailedAnswer: 'Sinasabi ng Pantheism na ang Diyos ay ang universe mismo ("lahat ay iisa, at lahat ay diyos"). Pero kung ang Diyos ay lahat, kasama na rin Niya ang mabuti at masama, ang cancer at ang paggaling, ang kalupitan at ang malasakit. Ang Diyos ng Bible ay mataas sa lahat pero personal din. Lumilikha Siya dahil sa pag-ibig, may kalooban, gusto ng relationship sa atin, at ipinakita ang Sarili Niya nang totoo sa pamamagitan ng pagpasok sa history ng tao kay Jesus para punasan ang mga luha natin.',
        keyScriptures: ['John 17:3', 'Psalm 139:1-4', '1 John 4:9-10'],
        recommendedThinkers: ['Dr. L.T. Jeyachandran', 'C.S. Lewis', 'Francis Schaeffer'],
      },
      {
        id: 'jud-1',
        worldview: 'judaism',
        question: 'Nasaan si Jesus sa Hebrew Scriptures (Tanakh / Old Testament)?',
        shortAnswer: 'Mahigit 300 tiyak na prophecy ang natupad kay Jesus, kasama ang Isaias 53, Awit 22, Daniel 9, at Mikas 5:2.',
        detailedAnswer: 'Daan-daang taon bago pa naimbento ang Roman crucifixion, inilarawan na ng Awit 22 ang pagtusok sa mga kamay at paa at ang pagsasapalaran sa mga damit. Inilalarawan ng Isaias 53 ang Suffering Servant: "Siya ay tinusok dahil sa ating mga pagsuway, dinurog dahil sa ating mga kasalanan; ang parusang nagdala sa atin ng kapayapaan ay nasa Kanya, at sa Kanyang mga sugat ay gumaling tayo." Hinulaan ng Daniel 9:24-26 na darating ang Messiah at "ihihiwalay" bago masira ang Second Temple (na nangyari noong 70 AD). Pinangalanan ng Mikas 5:2 ang Bethlehem Ephratah bilang lugar ng Kanyang kapanganakan.',
        keyScriptures: ['Isaiah 53:1-12', 'Psalm 22:1-18', 'Micah 5:2', 'Daniel 9:26'],
        recommendedThinkers: ['Dr. Michael Brown', 'Alfred Edersheim', 'Dr. Mitch Glaser'],
      },
      {
        id: 'jud-2',
        worldview: 'judaism',
        question: 'Bakit tinutupad ni Jesus ang Torah at hindi inaalis?',
        shortAnswer: 'Dumating si Jesus bilang tunay na Passover Lamb at High Priest, tinupad ang sistema ng mga handog, at sinimulan ang ipinangakong New Covenant.',
        detailedAnswer: 'Sa Jeremias 31:31-34, nangako ang Diyos ng New Covenant (Brit Chadashah) sa sambahayan ng Israel. Ang mga handog na hayop sa Temple ay mga anino na tumuturo sa minsanang handog ng Messiah. Sinabi ni Jesus: "Huwag ninyong isiping dumating ako para alisin ang Kautusan o ang mga Propeta; hindi ako dumating para alisin ang mga ito kundi para tuparin" (Mateo 5:17). Dahil kay Cristo, pinag-iisa ang mga Jew at Gentile sa pamamagitan ng faith bilang isang pamilya ni Abraham.',
        keyScriptures: ['Jeremiah 31:31-34', 'Matthew 5:17', 'Romans 11:17-24'],
        recommendedThinkers: ['Dr. Michael Brown', 'Stan Telchin', 'Jonathan Cahn'],
      },
    ],
    resources: [
      {
        id: 'art-1',
        title: 'Ang Good News sa 4 na Simpleng Kabanata: Creation, Fall, Redemption, Restoration',
        category: 'Pundasyon',
        readTime: '4 minutong basahin',
        summary: 'Ang malaking kuwento ng tao at kung bakit si Jesus ang tulay pabalik sa Diyos.',
        content: [
          '1. Creation: Mapagmahal na idinisenyo ng Diyos ang mundo na puno ng ganda, kaayusan, at dignidad ng tao, at nilikha Niya ito para makasama Siya.',
          '2. Fall: Pinili ng tao ang sariling kagustuhan at pagsuway, kaya nasira ang relasyon natin sa Diyos at pumasok sa mundo ang spiritual na kamatayan, guilt, at pagkawasak.',
          '3. Redemption: Hindi natin kayang iligtas ang sarili natin sa sariling sikap o relihiyosong ritwal, kaya isinugo ng Diyos si Jesus para mabuhay nang walang kasalanan, na hindi natin kayang gawin, at mamatay sa krus kapalit natin.',
          '4. Restoration: Dahil sa muling pagkabuhay ni Cristo, ang bawat nagtitiwala sa Kanya ay pinatatawad, inaampon bilang anak ng Diyos, at pinangakuan ng bagong buhay na walang hanggan.',
        ],
        scriptureReferences: ['Genesis 1:27', 'Romans 3:23', 'John 3:16', 'Revelation 21:4'],
      },
      {
        id: 'art-2',
        title: 'Iniligtas sa Grace, Hindi sa Gawa: Ang Radikal na Good News',
        category: 'Teolohiya',
        readTime: '3 minutong basahin',
        summary: 'Sinasabi ng bawat relihiyon sa mundo kung ano ang dapat GAWIN ng tao; ang Gospel lang ang nagsasabi kung ano ang NAGAWA na.',
        content: [
          'Karamihan sa mga worldview ay may hagdan ng mga gawa: mag-meditate nang sapat, sumunod sa sapat na batas, at gumawa ng sapat na ritwal para makuha ang pabor ng Diyos.',
          'Natatangi ang Christianity dahil ipinapahayag nito na bumaba ang Diyos sa hagdan para iligtas ang mga lubos na walang magawa.',
          'Gaya ng sabi sa Efeso 2:8-9: "Sapagkat sa biyaya kayo iniligtas sa pamamagitan ng pananampalataya. At hindi ito galing sa inyo; ito ay regalo ng Diyos, hindi bunga ng gawa, para walang makapagmalaki."',
          'Ang mabubuting gawa ay bunga ng kaligtasan, hindi ang ugat nito.',
        ],
        scriptureReferences: ['Ephesians 2:8-10', 'Romans 5:8', 'Galatians 2:16'],
      },
      {
        id: 'art-3',
        title: 'Faith Guide para sa mga Migrant at Dayuhan sa Switzerland',
        category: 'Komunidad',
        readTime: '5 minutong basahin',
        summary: 'Mga praktikal na tips para makahanap ng fellowship, spiritual na pagkain, at community bilang expat o migrant sa Switzerland.',
        content: [
          'Nakakatakot minsan ang paglipat sa Switzerland: apat na national language, magkakaibang local na patakaran, at medyo private na social structure.',
          'Ang mga Christian community sa Zurich, Geneva, Basel, Bern, at Ticino ay ilan sa mga pinaka-welcoming para sa mga bagong dating.',
          'Kahit German, French, Italian, Spanish, Portuguese, Albanian, Serbian, Filipino, Tamil, Bulgarian, Chinese, Japanese, Dari, o Pashto ang salita mo, may masiglang local o international na church na handang tumanggap sa iyo.',
          'Gamitin ang Connect section ng app na ito para makahanap ng church malapit sa iyo at makilala ang ibang believers.',
        ],
        scriptureReferences: ['Leviticus 19:34', 'Hebrews 10:24-25', 'Colossians 3:11'],
      },
    ],
  },
};

for (const { videoTitles, ...content } of [ta, bg, zh, ja, fa, ps]) {
  APP_CONTENT[content.code] = {
    ...content,
    videos: APP_CONTENT.en.videos.map((video, i) => ({ ...video, title: videoTitles[i] ?? video.title })),
  };
}

// Add the extra faith questions to every language.
const EXTRA_QUESTIONS = { en: enQuestions, de: deQuestions, fr: frQuestions, it: itQuestions, sq: sqQuestions, pt: ptQuestions, es: esQuestions, sr: srQuestions, fil: filQuestions, ta: taQuestions, bg: bgQuestions, zh: zhQuestions, ja: jaQuestions, fa: faQuestions, ps: psQuestions };
for (const [code, questions] of Object.entries(EXTRA_QUESTIONS)) {
  APP_CONTENT[code].apologetics = [...APP_CONTENT[code].apologetics, ...toItems(questions)];
}

// Languages written from right to left.
export const RTL_LANGUAGES = ['fa', 'ps'];

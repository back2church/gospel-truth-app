// Texts and settings of the shared back2church header ("Menu" and "Aa"), the same style in all our apps.
// NEEDS PROOFREAD: the translations below (all languages except en and de).
export interface ChromeCopy {
  menu: string; apps: string; onThisApp: string; ourApps: string; install: string;
  settings: string; language: string; appearance: string; dark: string; light: string; size: string; close: string;
  iosHint: string;
}
const c = (menu: string, apps: string, onThisApp: string, ourApps: string, install: string, settings: string, language: string,
  appearance: string, dark: string, light: string, size: string, close: string, iosHint: string): ChromeCopy =>
  ({ menu, apps, onThisApp, ourApps, install, settings, language, appearance, dark, light, size, close, iosHint });

const labels: Record<string, ChromeCopy> = {
  en: c('Menu', 'Apps', 'On this app', 'Our apps', 'Install app', 'Settings', 'Language', 'Appearance', 'Dark', 'Light', 'Letter size', 'Close', 'Tap Share, then "Add to Home Screen".'),
  de: c('Menü', 'Apps', 'In dieser App', 'Unsere Apps', 'App installieren', 'Einstellungen', 'Sprache', 'Darstellung', 'Dunkel', 'Hell', 'Schriftgrösse', 'Schliessen', 'Tippe auf «Teilen» und dann auf «Zum Home-Bildschirm».'),
  fr: c('Menu', 'Applis', 'Dans cette appli', 'Nos applis', 'Installer l’appli', 'Réglages', 'Langue', 'Apparence', 'Sombre', 'Clair', 'Taille du texte', 'Fermer', 'Touchez « Partager », puis « Sur l’écran d’accueil ».'),
  it: c('Menu', 'App', 'In questa app', 'Le nostre app', 'Installa l’app', 'Impostazioni', 'Lingua', 'Aspetto', 'Scuro', 'Chiaro', 'Dimensione testo', 'Chiudi', 'Tocca «Condividi», poi «Aggiungi alla schermata Home».'),
  sq: c('Menuja', 'Aplikacione', 'Në këtë aplikacion', 'Aplikacionet tona', 'Instalo aplikacionin', 'Cilësimet', 'Gjuha', 'Pamja', 'E errët', 'E çelët', 'Madhësia e shkronjave', 'Mbyll', 'Prek «Share», pastaj «Add to Home Screen».'),
  pt: c('Menu', 'Apps', 'Neste app', 'Nossos apps', 'Instalar o app', 'Configurações', 'Idioma', 'Aparência', 'Escuro', 'Claro', 'Tamanho da letra', 'Fechar', 'Toque em «Compartilhar» e depois em «Adicionar à Tela de Início».'),
  es: c('Menú', 'Apps', 'En esta app', 'Nuestras apps', 'Instalar la app', 'Ajustes', 'Idioma', 'Apariencia', 'Oscuro', 'Claro', 'Tamaño de letra', 'Cerrar', 'Toca «Compartir» y luego «Añadir a pantalla de inicio».'),
  sr: c('Meni', 'Aplikacije', 'U ovoj aplikaciji', 'Naše aplikacije', 'Instaliraj aplikaciju', 'Podešavanja', 'Jezik', 'Izgled', 'Tamno', 'Svetlo', 'Veličina slova', 'Zatvori', 'Dodirnite „Podeli“, zatim „Dodaj na početni ekran“.'),
  ta: c('பட்டி', 'செயலிகள்', 'இந்தச் செயலியில்', 'எங்கள் செயலிகள்', 'செயலியை நிறுவு', 'அமைப்புகள்', 'மொழி', 'தோற்றம்', 'இருள்', 'ஒளி', 'எழுத்து அளவு', 'மூடு', '«Share» என்பதைத் தட்டி, «Add to Home Screen» என்பதைத் தேர்ந்தெடுக்கவும்.'),
  bg: c('Меню', 'Приложения', 'В това приложение', 'Нашите приложения', 'Инсталирай', 'Настройки', 'Език', 'Изглед', 'Тъмен', 'Светъл', 'Размер на буквите', 'Затвори', 'Докоснете „Споделяне“, после „Добавяне към началния екран“.'),
  zh: c('菜单', '应用', '本应用', '我们的应用', '安装应用', '设置', '语言', '外观', '深色', '浅色', '字号', '关闭', '点按“分享”，再点“添加到主屏幕”。'),
  ja: c('メニュー', 'アプリ', 'このアプリ', '私たちのアプリ', 'アプリを追加', '設定', '言語', '表示', 'ダーク', 'ライト', '文字サイズ', '閉じる', '「共有」を押してから「ホーム画面に追加」を選んでください。'),
  fa: c('منو', 'برنامه‌ها', 'در این برنامه', 'برنامه‌های ما', 'نصب برنامه', 'تنظیمات', 'زبان', 'نمایش', 'تیره', 'روشن', 'اندازهٔ حروف', 'بستن', '«Share» و سپس «Add to Home Screen» را بزنید.'),
  ps: c('مینو', 'اپونه', 'په دې اپ کې', 'زموږ اپونه', 'اپ نصب کړئ', 'امستنې', 'ژبه', 'بڼه', 'تیاره', 'روښانه', 'د تورو اندازه', 'بندول', '«Share» او بیا «Add to Home Screen» ووهئ.'),
  fil: c('Menu', 'Mga app', 'Sa app na ito', 'Aming mga app', 'I-install ang app', 'Settings', 'Wika', 'Itsura', 'Madilim', 'Maliwanag', 'Laki ng letra', 'Isara', 'I-tap ang Share, saka ang "Add to Home Screen".'),
};
export const chromeCopy = (code: string): ChromeCopy => labels[code] || labels.en;

// Our apps, in the same order in all our apps: worship lyrics player, Gospel app, Bible. NEEDS PROOFREAD as above.
const appNames: Record<string, [string, string, string]> = {
  en: ['Worship lyrics player', 'Gospel app', 'Bible'],
  de: ['Lobpreis-Player', 'Gospel-App', 'Bibel'],
  fr: ['Lecteur de louange', 'Appli Évangile', 'Bible'],
  it: ['Lettore di lodi', 'App del Vangelo', 'Bibbia'],
  sq: ['Këngë adhurimi', 'Aplikacioni i Ungjillit', 'Bibla'],
  pt: ['Player de louvor', 'App do Evangelho', 'Bíblia'],
  es: ['Reproductor de alabanza', 'App del Evangelio', 'Biblia'],
  sr: ['Plejer za slavljenje', 'Aplikacija Jevanđelja', 'Biblija'],
  ta: ['ஆராதனைப் பாடல்கள்', 'நற்செய்திச் செயலி', 'வேதாகமம்'],
  bg: ['Плейър за прослава', 'Приложение за Евангелието', 'Библия'],
  zh: ['敬拜歌词播放器', '福音应用', '圣经'],
  ja: ['賛美歌詞プレーヤー', '福音アプリ', '聖書'],
  fa: ['پخش سرودهای پرستشی', 'برنامهٔ انجیل', 'کتاب مقدس'],
  ps: ['د عبادت سرودونه', 'د انجیل اپ', 'مقدس کتاب'],
  fil: ['Worship lyrics player', 'Gospel app', 'Bibliya'],
};
// This app is the one without a link.
export const OUR_APPS = (lang: string) => {
  const [worship, gospel, bible] = appNames[lang] || appNames.en;
  return [
    { name: 'back2church', href: 'https://back2church.org/' },
    { name: worship, href: 'https://back2church.github.io/praise-songs-with-subs/' },
    { name: gospel, href: null },
    { name: bible, href: 'https://back2church.org/bibel/' },
    { name: 'Wiki', href: 'https://back2church.org/wiki/' },
  ];
};

// Dark / light and letter size, saved on this device (same names as on back2church.org).
export const SIZES = ['s', 'm', 'l', 'xl'] as const;
export type Size = typeof SIZES[number];
export type Theme = 'dark' | 'light';
const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
export const savedTheme = (): Theme => (read('b2c-theme') === 'light' ? 'light' : 'dark');
export const savedSize = (): Size => SIZES.find((s) => s === read('b2c-size')) || 'm';
export const applyLook = (theme: Theme, size: Size) => {
  document.documentElement.dataset.theme = theme;
  document.documentElement.dataset.size = size;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#ffffff' : '#000000');
  try { localStorage.setItem('b2c-theme', theme); localStorage.setItem('b2c-size', size); } catch {}
};

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SUPPORTED_LANGUAGES, LanguageContent } from '../data.ts';
import { designCopy, nextStepsMenuLabel } from '../designCopy.ts';
import { chromeCopy, OUR_APPS, SIZES, savedSize, savedTheme, applyLook } from '../chrome.ts';

interface HeaderProps {
  currentLang: LanguageContent;
  selectedLangCode: string;
  onSelectLang: (code: string) => void;
  onNavigate: (sectionId: string) => void;
  isHomePage: boolean; // false on the video library / resources page
}

// The menu: 4 items, always in this order, in every language.
// The ids are the ids of the sections in App.tsx.
const MENU_ITEMS = ['discover', 'apologetics', 'next-steps', 'connect'];
type Open = null | 'menu' | 'apps' | 'settings';

// One header for all back2church apps. Phone: logo, "Menu" (pages, then our apps) and "Aa" (settings).
// Wide screens: the pages stay in the bar, "Apps" opens our apps.
export const Header: React.FC<HeaderProps> = ({currentLang, selectedLangCode, onSelectLang, onNavigate, isHomePage}) => {
  const [active, setActive] = useState('discover');
  const [open, setOpen] = useState<Open>(null);
  const [theme, setTheme] = useState(savedTheme);
  const [size, setSize] = useState(savedSize);
  const [installEvent, setInstallEvent] = useState<any>(null);
  const [showIosHint, setShowIosHint] = useState(false);
  const header = useRef<HTMLElement>(null);
  const copy = designCopy(currentLang.code);
  const ui = chromeCopy(currentLang.code);
  const items = [
    {id: 'discover', label: copy.discover},
    {id: 'apologetics', label: copy.questions},
    {id: 'next-steps', label: nextStepsMenuLabel(currentLang.code, currentLang.nextStepsSection.title)},
    {id: 'connect', label: copy.connect},
  ];
  const standalone = window.matchMedia('(display-mode: standalone)').matches || (navigator as any).standalone === true;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);

  useEffect(() => applyLook(theme, size), [theme, size]);
  useEffect(() => {
    const onPrompt = (e: Event) => { e.preventDefault(); setInstallEvent(e); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);
  // A tap outside the header or the Escape key closes the open list.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: Event) => { if (!header.current?.contains(e.target as Node)) setOpen(null); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); };
    document.addEventListener('pointerdown', onClick);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onClick); document.removeEventListener('keydown', onKey); };
  }, [open]);
  useEffect(() => {
    // On the video library / resources page "Discover" is highlighted.
    if (!isHomePage) { setActive('discover'); return; }
    // Scroll spy: the active item is the last section whose top is above 45% of the screen.
    const update = () => {
      let current = MENU_ITEMS[0];
      for (const id of MENU_ITEMS) if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= innerHeight * .45) current = id;
      setActive(current);
    };
    window.addEventListener('scroll', update, {passive: true});
    update();
    return () => window.removeEventListener('scroll', update);
  }, [isHomePage]);

  const toggle = (which: Open) => setOpen(open === which ? null : which);
  const go = (id: string) => { setOpen(null); onNavigate(id); };
  const install = async () => {
    setOpen(null);
    if (!installEvent) { setShowIosHint(true); return; }
    installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
  };
  const link = ({id, label}: {id: string; label: string}) => <button key={id} type="button" onClick={() => go(id)}
    aria-current={active === id ? 'location' : undefined} className="nav-item">{label}</button>;
  const apps = <>
    <p className="drop-label">{ui.ourApps}</p>
    {OUR_APPS(currentLang.code).map((app) => app.href
      ? <a key={app.name} className="drop-row" href={app.href}>{app.name}</a>
      : <button key={app.name} type="button" className="drop-row" aria-current="page" onClick={() => go('discover')}>{app.name}</button>)}
    {!standalone && (installEvent || ios) && <button type="button" className="drop-row" onClick={install}>{ui.install}</button>}
  </>;

  return <header className="site-header" ref={header}>
    <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:bg-white focus:p-3">{currentLang.hero.ctaGospel}</a>
    <div className="header-inner">
      <button type="button" onClick={() => go('discover')} className="wordmark">
        <img src="/logo.png" alt="" width="40" height="40" />
        <span>Good News<span className="brand-sub"> &amp; Truth</span></span>
      </button>
      <nav className="desktop-nav" aria-label={currentLang.nav.home}>{items.map(link)}</nav>
      <div className="header-pills">
        <button type="button" className="pill menu-pill" aria-expanded={open === 'menu'} onClick={() => toggle('menu')}>{ui.menu}<ChevronDown size={14} strokeWidth={3} aria-hidden="true" /></button>
        <button type="button" className="pill apps-pill" aria-expanded={open === 'apps'} onClick={() => toggle('apps')}>{ui.apps}<ChevronDown size={14} strokeWidth={3} aria-hidden="true" /></button>
        <button type="button" className="pill aa-pill" aria-expanded={open === 'settings'} aria-label={ui.settings} title={ui.settings} onClick={() => toggle('settings')}>Aa</button>
      </div>
      {open === 'menu' && <div className="drop">
        <p className="drop-label">{ui.onThisApp}</p>
        {items.map(({id, label}) => <button key={id} type="button" className="drop-row" aria-current={active === id ? 'location' : undefined} onClick={() => go(id)}>{label}</button>)}
        {apps}
      </div>}
      {open === 'apps' && <div className="drop">{apps}</div>}
      {open === 'settings' && <div className="drop settings">
        <div className="settings-head"><h2>{ui.settings}</h2><button type="button" className="pill" onClick={() => setOpen(null)}>{ui.close}</button></div>
        <label className="drop-label" htmlFor="lang">{ui.language}</label>
        <select id="lang" value={selectedLangCode} onChange={event => onSelectLang(event.target.value)} aria-label={currentLang.ui.selectLanguage}>
          {SUPPORTED_LANGUAGES.map(language => <option key={language.code} value={language.code}>{language.nativeName}</option>)}
        </select>
        <p className="drop-label">{ui.appearance}</p>
        <div className="seg">{(['dark', 'light'] as const).map((value) => <button key={value} type="button" aria-pressed={theme === value} onClick={() => setTheme(value)}>{ui[value]}</button>)}</div>
        <p className="drop-label">{ui.size}</p>
        <div className="seg sizes">{SIZES.map((value) => <button key={value} type="button" aria-pressed={size === value} aria-label={`${ui.size} ${value.toUpperCase()}`} onClick={() => setSize(value)}>A</button>)}</div>
      </div>}
    </div>
    {showIosHint && <div className="ios-hint" role="status"><span>{ui.iosHint}</span><button type="button" className="pill" onClick={() => setShowIosHint(false)}>{ui.close}</button></div>}
  </header>;
};

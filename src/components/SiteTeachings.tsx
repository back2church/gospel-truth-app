import React, { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

// Teachings published in Notion with Level "Unbeliever", read from back2church.org
// (which is built from Notion). Nothing to edit here when a new one is published.
// Only German and English exist there; other languages show nothing.
const SITE = 'https://back2church.org';
const HEADINGS: Record<string, { title: string; language: RegExp }> = {
  de: { title: 'Aus unseren Lehren', language: /^(german|deutsch)$/i },
  en: { title: 'From our teachings', language: /^english$/i },
};

interface SiteEntry {
  id: string;
  title: string;
  props: { Level?: string; Language?: string };
}

export const SiteTeachings: React.FC<{ langCode: string }> = ({ langCode }) => {
  const [entries, setEntries] = useState<SiteEntry[]>([]);
  const heading = HEADINGS[langCode];

  useEffect(() => {
    if (!heading) return;
    const controller = new AbortController();
    fetch(`${SITE}/data/wiki.json`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: { entries: SiteEntry[] }) => setEntries(data.entries))
      .catch(() => {}); // the site is unreachable: the page simply shows no list
    return () => controller.abort();
  }, [heading]);

  if (!heading) return null;
  const shown = entries.filter(
    (e) => e.props.Level === 'Unbeliever' && heading.language.test(e.props.Language ?? ''),
  );
  if (!shown.length) return null;

  return (
    <div className="mt-12">
      <h3 className="text-2xl font-serif font-bold text-slate-900 text-center mb-6">{heading.title}</h3>
      <ul className="max-w-2xl mx-auto space-y-3">
        {shown.map((entry) => (
          <li key={entry.id}>
            <a
              href={`${SITE}/#wiki/${entry.id}`}
              target="_blank"
              rel="noopener"
              className="flex items-center justify-between gap-4 bg-white/90 border border-slate-200/80 rounded-2xl p-5 font-semibold text-slate-900 hover:text-sky-700 hover:shadow-md transition-all"
            >
              <span>{entry.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

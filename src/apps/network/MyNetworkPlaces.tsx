import { Network, ExternalLink } from 'lucide-react';
import { useApp } from '../../contexts/useApp';
import { networkPlacesText, type NetworkPlacesStringKey } from '../../i18n/networkPlacesStrings';

interface NetworkEntry {
  name: string;
  url: string;
  descriptionKey: NetworkPlacesStringKey;
}

// A fixed, read-only allowlist of well-known public archives, per the original request. Browsers
// cannot browse FTP directly and these servers do not send CORS headers for cross-origin directory
// listings, so each entry opens as a normal HTTPS link in a new tab rather than rendering inline.
const ENTRIES: NetworkEntry[] = [
  { name: 'ftp.gnu.org', url: 'https://ftp.gnu.org/gnu/', descriptionKey: 'gnuFtpDesc' },
  { name: 'ftp.debian.org', url: 'https://ftp.debian.org/debian/', descriptionKey: 'debianFtpDesc' },
  { name: 'ftp.kernel.org', url: 'https://ftp.kernel.org/pub/', descriptionKey: 'kernelFtpDesc' },
  { name: 'archive.mozilla.org', url: 'https://archive.mozilla.org/pub/', descriptionKey: 'mozillaFtpDesc' },
];

/**
 * "My Network Places" (Windows 2000 desktop), also used as "Network Neighborhood" on 95/98.
 * Lists a handful of well-known, safe public archives as plain HTTPS links.
 */
export function MyNetworkPlaces() {
  const { language } = useApp();
  const t = (key: NetworkPlacesStringKey) => networkPlacesText(language, key);

  return (
    <div className="w-full h-full flex flex-col bg-slate-900 text-gray-100 font-sans select-none overflow-y-auto">
      <header className="flex items-center gap-3 px-4 py-3 bg-slate-800/80 border-b border-white/10 shrink-0">
        <div className="w-9 h-9 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center">
          <Network size={18} />
        </div>
        <h1 className="text-sm font-bold text-white tracking-wide">{t('myNetworkPlacesTitle')}</h1>
      </header>

      <main className="p-4 flex-1 space-y-3">
        <p className="text-[11px] text-gray-400">{t('networkPlacesIntro')}</p>

        <ul className="space-y-2">
          {ENTRIES.map((entry) => (
            <li key={entry.name} className="p-3 rounded-xl bg-slate-800/60 border border-white/10 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">{entry.name}</p>
                <p className="text-[11px] text-gray-400">{t(entry.descriptionKey)}</p>
              </div>
              <a
                href={entry.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 text-xs text-white transition-all shrink-0"
              >
                {t('openLink')} <ExternalLink size={12} />
              </a>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

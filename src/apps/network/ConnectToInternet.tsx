import { useEffect, useState, useCallback } from 'react';
import { Globe, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../contexts/useApp';
import { networkPlacesText } from '../../i18n/networkPlacesStrings';
import { fetchConnectionInfo, type ConnectionInfo } from '../../system/network/connectionInfoService';

/**
 * "Connect to the Internet" (Windows 2000 desktop). The connection itself is always shown as
 * active, per the original request — there is no dial-up/disconnect state in this project — and
 * the window additionally looks up the visitor's real public IP, approximate location and
 * network provider from a public lookup API, with a visible note naming the source.
 */
export function ConnectToInternet() {
  const { language } = useApp();
  const t = (key: Parameters<typeof networkPlacesText>[1]) => networkPlacesText(language, key);

  const [info, setInfo] = useState<ConnectionInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(false);
    // Clear any previously displayed result up front: a failed retry must never leave stale
    // IP/location/provider data on screen looking like the current, successful result.
    setInfo(null);
    try {
      const result = await fetchConnectionInfo(forceRefresh);
      setInfo(result);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const locationText = [info?.city, info?.region, info?.country].filter(Boolean).join(', ');

  return (
    <div className="w-full h-full flex flex-col bg-slate-900 text-gray-100 font-sans select-none overflow-y-auto">
      <header className="flex items-center gap-3 px-4 py-3 bg-slate-800/80 border-b border-white/10 shrink-0">
        <div className="w-9 h-9 rounded-full bg-sky-500/20 text-sky-400 border border-sky-500/30 flex items-center justify-center">
          <Globe size={18} />
        </div>
        <div>
          <h1 className="text-sm font-bold text-white tracking-wide">{t('connectToInternetTitle')}</h1>
          <p className="text-[11px] text-emerald-400 flex items-center gap-1 mt-0.5">
            <CheckCircle2 size={12} /> {t('statusConnected')}
          </p>
        </div>
      </header>

      <main className="p-4 flex-1 space-y-4">
        <div className="p-4 rounded-xl bg-slate-800/60 border border-white/10 space-y-3">
          {loading && (
            <p className="text-xs text-gray-400">{t('checkingConnection')}</p>
          )}

          {!loading && info && (
            <dl className="text-xs space-y-2">
              <div className="flex justify-between gap-4">
                <dt className="text-gray-400">{t('ipAddressLabel')}</dt>
                <dd className="font-mono text-white">{info.ip}</dd>
              </div>
              {locationText && (
                <div className="flex justify-between gap-4">
                  <dt className="text-gray-400">{t('locationLabel')}</dt>
                  <dd className="text-white text-right">{locationText}</dd>
                </div>
              )}
              {info.org && (
                <div className="flex justify-between gap-4">
                  <dt className="text-gray-400">{t('providerLabel')}</dt>
                  <dd className="text-white text-right">{info.org}</dd>
                </div>
              )}
            </dl>
          )}

          {!loading && error && (
            <p className="text-xs text-rose-400">{t('errorNote')}</p>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-white/5">
            <p className="text-[10px] text-gray-500">
              {!error && info ? (
                <>
                  {t('sourceNote')}{' '}
                  <a href={info.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-300">
                    {info.sourceName}
                  </a>
                </>
              ) : null}
            </p>
            <button
              type="button"
              onClick={() => void load(true)}
              disabled={loading}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 active:scale-95 text-[11px] text-white transition-all disabled:opacity-50"
            >
              <RefreshCw size={11} className={loading ? 'animate-spin' : ''} />
              {t('retry')}
            </button>
          </div>
        </div>

        <p className="text-[11px] text-gray-500">{t('alwaysOnNote')}</p>
      </main>
    </div>
  );
}

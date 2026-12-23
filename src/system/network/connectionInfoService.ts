export interface ConnectionInfo {
  ip: string;
  city?: string;
  region?: string;
  country?: string;
  org?: string;
  sourceName: string;
  sourceUrl: string;
}

// A previous revision persisted the looked-up IP/location into sessionStorage. Looking up a
// visitor's IP is unavoidable to show it, but writing it to any persistent browser storage is not:
// drop that old key if a prior visit left it behind, and never write there again.
const LEGACY_STORAGE_KEY = 'webos_connection_info_cache_v1';
if (typeof window !== 'undefined') {
  try {
    sessionStorage.removeItem(LEGACY_STORAGE_KEY);
  } catch {
    // Storage unavailable; nothing to clean up
  }
}

const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes, same freshness window as the market-rates widget

// In-memory only (module-scoped, cleared on full page reload) — never written to any persistent
// or session storage, so the visitor's IP/location is never retained on disk.
let memoryCache: { info: ConnectionInfo; fetchedAt: number } | null = null;

function readCache(): ConnectionInfo | null {
  if (memoryCache && Date.now() - memoryCache.fetchedAt < CACHE_TTL_MS) {
    return memoryCache.info;
  }
  return null;
}

function writeCache(info: ConnectionInfo): void {
  memoryCache = { info, fetchedAt: Date.now() };
}

async function fetchWithTimeout(url: string, timeoutMs = 6000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Looks up the visitor's public IP address and approximate location/provider, for the
 * "Connect to the Internet" window. Tries ipwho.is first (no API key, CORS-enabled), falling
 * back to ipapi.co if that fails. Both are free public lookup services, not something this
 * project runs or controls; the result always names which one answered.
 */
export async function fetchConnectionInfo(forceRefresh = false): Promise<ConnectionInfo> {
  if (!forceRefresh) {
    const cached = readCache();
    if (cached) return cached;
  }

  try {
    const res = await fetchWithTimeout('https://ipwho.is/');
    if (res.ok) {
      const data = await res.json();
      if (data && data.success !== false && typeof data.ip === 'string' && data.ip) {
        const info: ConnectionInfo = {
          ip: data.ip,
          city: data.city || undefined,
          region: data.region || undefined,
          country: data.country || undefined,
          org: data.connection?.isp || data.connection?.org || undefined,
          sourceName: 'ipwho.is',
          sourceUrl: 'https://ipwho.is/',
        };
        writeCache(info);
        return info;
      }
    }
  } catch {
    // Fall through to the backup provider
  }

  try {
    const res = await fetchWithTimeout('https://ipapi.co/json/');
    if (res.ok) {
      const data = await res.json();
      if (data && typeof data.ip === 'string' && data.ip) {
        const info: ConnectionInfo = {
          ip: data.ip,
          city: data.city || undefined,
          region: data.region || undefined,
          country: data.country_name || undefined,
          org: data.org || undefined,
          sourceName: 'ipapi.co',
          sourceUrl: 'https://ipapi.co/',
        };
        writeCache(info);
        return info;
      }
    }
  } catch {
    // Both providers failed
  }

  throw new Error('Could not look up connection details');
}

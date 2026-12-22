export interface ConnectionInfo {
  ip: string;
  city?: string;
  region?: string;
  country?: string;
  org?: string;
  sourceName: string;
  sourceUrl: string;
}

const STORAGE_KEY = 'webos_connection_info_cache_v1';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes, same freshness window as the market-rates widget

interface CachedConnectionInfo {
  info: ConnectionInfo;
  fetchedAt: string;
}

function readCache(): ConnectionInfo | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const cached = JSON.parse(raw) as CachedConnectionInfo;
    if (Date.now() - new Date(cached.fetchedAt).getTime() < CACHE_TTL_MS) {
      return cached.info;
    }
  } catch {
    // Ignore malformed/unavailable storage
  }
  return null;
}

function writeCache(info: ConnectionInfo): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: CachedConnectionInfo = { info, fetchedAt: new Date().toISOString() };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Storage unavailable; just skip caching
  }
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
      if (data && data.success !== false && data.ip) {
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
      if (data && data.ip) {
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

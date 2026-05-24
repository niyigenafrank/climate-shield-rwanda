const CACHE_PREFIX = "climate_";

export const setCache = (key, data, ttlMinutes = 30) => {
  try {
    const item = {
      data,
      expiry: Date.now() + ttlMinutes * 60 * 1000,
    };
    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(item));
  } catch {
    // localStorage full or unavailable
  }
};

export const getCache = (key) => {
  try {
    const raw = localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const item = JSON.parse(raw);
    if (Date.now() > item.expiry) {
      localStorage.removeItem(CACHE_PREFIX + key);
      return null;
    }
    return item.data;
  } catch {
    return null;
  }
};

export const clearCache = (prefix = "") => {
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(CACHE_PREFIX + prefix)) keys.push(k);
  }
  keys.forEach((k) => localStorage.removeItem(k));
};

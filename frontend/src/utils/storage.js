const canUseStorage = typeof window !== 'undefined' && typeof localStorage !== 'undefined';

export function loadFromStorage(key, fallback) {
  if (!canUseStorage) return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.warn('Failed to load from storage', error);
    return fallback;
  }
}

export function saveToStorage(key, value) {
  if (!canUseStorage) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn('Failed to save to storage', error);
  }
}

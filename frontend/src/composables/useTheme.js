import { ref, watchEffect } from 'vue';
import { loadFromStorage, saveToStorage } from '../utils/storage';

const THEME_KEY = 'cap_theme';
const theme = ref(loadFromStorage(THEME_KEY, 'light'));
let initialized = false;

const applyTheme = (value) => {
  const target = document.body;
  target.setAttribute('data-theme', value);
};

export function useTheme() {
  if (!initialized) {
    watchEffect(() => {
      applyTheme(theme.value);
      saveToStorage(THEME_KEY, theme.value);
    });
    initialized = true;
  }

  const toggle = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light';
  };

  return { theme, toggle };
}

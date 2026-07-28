import { translations, type Locale } from '../data/translations'

const STORAGE_KEY = 'portfolio-locale'

export function useLocale() {
  const locale = useState<Locale>('locale', () => 'fr')

  const t = computed(() => translations[locale.value])

  function setLocale(next: Locale) {
    locale.value = next
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, next)
      document.documentElement.lang = next
    }
  }

  function initLocale() {
    if (!import.meta.client) return
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'fr' || saved === 'en') {
      setLocale(saved)
      return
    }
    const prefersEn = navigator.language.toLowerCase().startsWith('en')
    setLocale(prefersEn ? 'en' : 'fr')
  }

  return {
    locale,
    t,
    setLocale,
    initLocale,
  }
}

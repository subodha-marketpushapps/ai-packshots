import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
// import LanguageDetector from 'i18next-browser-languagedetector';
import Backend from 'i18next-locize-backend';

// Locize configuration
// These values should be set via environment variables or config
const LOCIZE_PROJECT_ID = '7c612dbf-c822-42df-8766-ed28097dd3b1'; 
const LOCIZE_API_KEY = 'ff6ddb70-8763-4a6e-90a2-176fd248b2a7';
const LOCIZE_VERSION = 'latest';

i18n
  // Load translations from Locize
  .use(Backend)
  // Detect user language
  // .use(LanguageDetector)
  // Pass the i18n instance to react-i18next
  .use(initReactI18next)
  // Initialize i18next
  .init({
    // Fallback language
    fallbackLng: 'en',
    
    // Default namespace
    defaultNS: 'translations',
    // Load multiple namespaces if needed
    ns: ['translations'],
    // Preload all namespaces
    load: 'languageOnly', // or 'all' to load all languages

    // Locize backend configuration
    backend: {
      projectId: LOCIZE_PROJECT_ID,
      apiKey: LOCIZE_API_KEY,
      referenceLng: 'en',
      version: LOCIZE_VERSION,
      // Enable reloading translations in development (minimum 60 seconds)
      // Set to false in production to disable auto-reload
      reloadInterval: 60 * 1000, // 60 seconds (minimum recommended value)
    },

    // Automatically save missing keys to Locize
    saveMissing: true,
    // Update existing keys if they change
    updateMissing: true,

    // Language detection options
    detection: {
      // Order of language detection
      order: ['localStorage', 'navigator', 'htmlTag'],
      // Cache user language
      caches: ['localStorage'],
    },

    // React i18next options
    react: {
      useSuspense: false, // Set to true if you want to use Suspense
    },

    // Debug mode (only in development)
    debug: true, //process.env.NODE_ENV === 'development',

    // Interpolation options
    interpolation: {
      escapeValue: false, // React already escapes values
    },
  });

export default i18n;


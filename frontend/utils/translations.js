/**
 * @fileoverview This file contains multilingual text strings for the application's UI.
 * It provides translations for English, Hindi, and Punjabi to support a rural-friendly interface.
 */

// English translations
const en = {
  app: {
    name: "Telemedicine App",
    welcome: "Welcome to your Telemedicine App!",
    tagline: "Your health, our priority."
  },
  navigation: {
    symptomChecker: "Symptom Checker",
    patientRecords: "Patient Records",
    medicineStock: "Medicine Stock",
  },
  symptomPage: {
    heading: "Symptom Checker",
    subheading: "Enter your symptoms to get a quick prediction.",
    placeholder: "e.g., fever, cough, headache",
    button: "Check Symptoms"
  },
  recordsPage: {
    heading: "Patient Records",
    subheading: "Your digital health records.",
    emptyMessage: "No records found.",
  },
  medicinePage: {
    heading: "Medicine Stock",
    subheading: "Check real-time medicine availability.",
    emptyMessage: "No medicines found.",
  },
  common: {
    loading: "Loading...",
    error: "An error occurred. Please try again.",
    back: "Back"
  }
};

// Hindi translations (transliterated for clarity)
const hi = {
  app: {
    name: "टेलीमेडिसिन ऐप",
    welcome: "आपके टेलीमेडिसिन ऐप में आपका स्वागत है!",
    tagline: "आपकी सेहत, हमारी प्राथमिकता।"
  },
  navigation: {
    symptomChecker: "लक्षण जांचकर्ता",
    patientRecords: "रोगी रिकॉर्ड",
    medicineStock: "दवा स्टॉक",
  },
  symptomPage: {
    heading: "लक्षण जांचकर्ता",
    subheading: "त्वरित भविष्यवाणी पाने के लिए अपने लक्षण दर्ज करें।",
    placeholder: "उदाहरण: बुखार, खांसी, सिरदर्द",
    button: "लक्षण जांचें"
  },
  recordsPage: {
    heading: "रोगी रिकॉर्ड",
    subheading: "आपके डिजिटल स्वास्थ्य रिकॉर्ड।",
    emptyMessage: "कोई रिकॉर्ड नहीं मिला।",
  },
  medicinePage: {
    heading: "दवा स्टॉक",
    subheading: "दवा की वास्तविक समय उपलब्धता जांचें।",
    emptyMessage: "कोई दवा नहीं मिली।",
  },
  common: {
    loading: "लोड हो रहा है...",
    error: "एक त्रुटि हुई। कृपया पुन: प्रयास करें।",
    back: "वापस"
  }
};

// Punjabi translations (transliterated for clarity)
const pa = {
  app: {
    name: "ਟੈਲੀਮੈਡੀਸਨ ਐਪ",
    welcome: "ਤੁਹਾਡੀ ਟੈਲੀਮੈਡੀਸਨ ਐਪ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ!",
    tagline: "ਤੁਹਾਡੀ ਸਿਹਤ, ਸਾਡੀ ਪਹਿਲ।"
  },
  navigation: {
    symptomChecker: "ਲੱਛਣ ਜਾਂਚਕਰਤਾ",
    patientRecords: "ਮਰੀਜ਼ ਦੇ ਰਿਕਾਰਡ",
    medicineStock: "ਦਵਾਈ ਦਾ ਸਟਾਕ",
  },
  symptomPage: {
    heading: "ਲੱਛਣ ਜਾਂਚਕਰਤਾ",
    subheading: "ਤੁਰੰਤ ਭਵਿੱਖਬਾਣੀ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੇ ਲੱਛਣ ਦਾਖਲ ਕਰੋ।",
    placeholder: "ਉਦਾਹਰਨ: ਬੁਖਾਰ, ਖੰਘ, ਸਿਰ ਦਰਦ",
    button: "ਲੱਛਣਾਂ ਦੀ ਜਾਂਚ ਕਰੋ"
  },
  recordsPage: {
    heading: "ਦਵਾ ਦਾ ਸਟਾਕ",
    subheading: "ਅਸਲ-ਸਮੇਂ ਵਿੱਚ ਦਵਾਈ ਦੀ ਉਪਲਬਧਤਾ ਦੀ ਜਾਂਚ ਕਰੋ।",
    emptyMessage: "ਕੋਈ ਦਵਾਈ ਨਹੀਂ ਮਿਲੀ।",
  },
  medicinePage: {
    heading: "ਮਰੀਜ਼ ਦੇ ਰਿਕਾਰਡ",
    subheading: "ਤੁਹਾਡੇ ਡਿਜੀਟਲ ਸਿਹਤ ਰਿਕਾਰਡ।",
    emptyMessage: "ਕੋਈ ਰਿਕਾਰਡ ਨਹੀਂ ਮਿਲਿਆ।",
  },
  common: {
    loading: "ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...",
    error: "ਇੱਕ ਗਲਤੀ ਹੋਈ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    back: "ਵਾਪਸ"
  }
};


// Export the translation objects
export const translations = {
  en,
  hi,
  pa,
};

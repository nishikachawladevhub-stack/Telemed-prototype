/**
 * Unified Design System for स्वास्थSetu
 * Clean, professional, futuristic blue theme
 */

export const colors = {
  // Primary Blue Palette
  primary: {
    50: '#eff6ff',   // Lightest blue
    100: '#dbeafe',  // Very light blue
    200: '#bfdbfe',  // Light blue
    300: '#93c5fd',  // Medium light blue
    400: '#60a5fa',  // Medium blue
    500: '#3b82f6',  // Primary blue
    600: '#2563eb',  // Dark blue
    700: '#1d4ed8',  // Darker blue
    800: '#1e40af',  // Very dark blue
    900: '#1e3a8a',  // Darkest blue
  },
  
  // Neutral Grays
  neutral: {
    50: '#f8fafc',   // Lightest gray
    100: '#f1f5f9',  // Very light gray
    200: '#e2e8f0',  // Light gray
    300: '#cbd5e1',  // Medium light gray
    400: '#94a3b8',  // Medium gray
    500: '#64748b',  // Base gray
    600: '#475569',  // Dark gray
    700: '#334155',  // Darker gray
    800: '#1e293b',  // Very dark gray
    900: '#0f172a',  // Darkest gray
  },
  
  // Semantic Colors (all blue-based)
  success: '#10b981',  // Blue-green
  warning: '#f59e0b',  // Blue-orange
  error: '#ef4444',    // Red (kept for emergency)
  info: '#3b82f6',     // Primary blue
};

export const typography = {
  fontFamily: 'System',
  sizes: {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
  weights: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
};

export const borderRadius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  full: 9999,
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
};

// Vector-style icons (using Unicode symbols that look like flat icons)
export const icons = {
  // Navigation
  home: '◉',
  help: '?',
  profile: '◐',
  settings: '⚙',
  
  // Medical
  medical: '⚕',
  prescription: '◈',
  hospital: '◊',
  doctor: '◉',
  emergency: '◈',
  
  // Actions
  add: '+',
  edit: '✎',
  delete: '✕',
  search: '◈',
  filter: '◈',
  download: '⬇',
  upload: '⬆',
  share: '◈',
  notification: '◈',
  
  // Status
  active: '●',
  inactive: '○',
  pending: '◐',
  completed: '✓',
  error: '✕',
  
  // UI Elements
  arrowRight: '▶',
  arrowLeft: '◀',
  arrowDown: '▼',
  arrowUp: '▲',
  menu: '☰',
  close: '✕',
  check: '✓',
  
  // Content
  document: '◈',
  calendar: '◈',
  clock: '◈',
  location: '◈',
  phone: '◈',
  email: '◈',
  website: '◈',
  
  // Maternal & Child Care
  maternal: '◈',
  baby: '◈',
  vaccination: '◈',
  breastfeeding: '◈',
  
  // Pharmacy
  pharmacy: '◈',
  medicine: '◈',
  pill: '◈',
  
  // Records
  records: '◈',
  report: '◈',
  chart: '◈',
  
  // Authentication
  login: '◈',
  signup: '◈',
  guest: '◈',
  user: '◐',
  
  // Language
  language: '◈',
  translate: '◈',
};

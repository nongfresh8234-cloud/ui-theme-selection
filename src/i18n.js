const translations = {
  en: {
    welcome: 'Welcome',
    subtitle: 'Choose how you want the app to look and feel.',
    settings: 'Settings',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    language: 'Language',
    english: 'English',
    thai: 'Thai',
    reset: 'Reset Settings',
    preview: 'Preview',
    currentTheme: 'Current Theme',
    currentLanguage: 'Current Language',
    previewMessage: 'This is your preference preview.'
  },
  th: {
    welcome: 'ยินดีต้อนรับ',
    subtitle: 'เลือกธีมและภาษาที่คุณต้องการใช้งาน',
    settings: 'การตั้งค่า',
    theme: 'ธีม',
    light: 'สว่าง',
    dark: 'มืด',
    language: 'ภาษา',
    english: 'อังกฤษ',
    thai: 'ไทย',
    reset: 'รีเซ็ตการตั้งค่า',
    preview: 'ตัวอย่าง',
    currentTheme: 'ธีมปัจจุบัน',
    currentLanguage: 'ภาษาปัจจุบัน',
    previewMessage: 'นี่คือหน้าตัวอย่างการตั้งค่า'
  }
}

export function getText(language) {
  return translations[language] ?? translations.en
}

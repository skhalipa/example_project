import antdEnUS from 'antd/es/locale/en_US';
import antdRuRU from 'antd/es/locale/ru_RU';

export const LocalesConfig = {
  locales: [
    // t('menu.item.russian', { defaultValue: 'Russian', ns: 'languages' })
    { name: 'russian', reactCountryFlag: 'ru', locale: 'ru', antd: antdRuRU},

    // t('menu.item.english', { defaultValue: 'English', ns: 'languages' })
    { name: 'english', reactCountryFlag: 'us', locale: 'en', antd: antdEnUS},
  ],
  primaryLanguage: 'ru',
  secondaryLanguages: ['en'],
};

import type { StrapiApp } from '@strapi/strapi/admin';
import logo from './extensions/ofga-logo.png';

export default {
  config: {
    auth: {
      logo,
    },
    menu: {
      logo,
    },
    theme: {
      light: {
        colors: {
          primary100: '#fce8e8',
          primary200: '#f5b3b3',
          primary500: '#cc2229',
          primary600: '#b91d23',
          primary700: '#a3191f',
          buttonPrimary500: '#cc2229',
          buttonPrimary600: '#b91d23',
        },
      },
      dark: {
        colors: {
          primary100: '#3a1518',
          primary200: '#5c1f24',
          primary500: '#cc2229',
          primary600: '#d94449',
          primary700: '#e66569',
          buttonPrimary500: '#cc2229',
          buttonPrimary600: '#d94449',
        },
      },
    },
    tutorials: false,
    notifications: { releases: false },
    translations: {
      en: {
        'app.components.LeftMenu.navbrand.title': 'OFGA Admin',
        'app.components.LeftMenu.navbrand.workplace': 'Content Dashboard',
        'content-manager.header.name': 'OFGA Content',
        'global.plugins.content-manager': 'Manage Content',
        'global.plugins.content-manager.description': 'Manage your OFGA website content',
      },
    },
  },
  bootstrap(_app: StrapiApp) {},
};

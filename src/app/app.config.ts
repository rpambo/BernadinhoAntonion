import {
  ApplicationConfig,
  importProvidersFrom,
  provideZoneChangeDetection
} from '@angular/core';

import {
  provideRouter,
  withInMemoryScrolling
} from '@angular/router';

import { routes } from './app.routes';

import {
  provideHttpClient,
  withFetch
} from '@angular/common/http';

import {
  NgcCookieConsentConfig,
  NgcCookieConsentModule
} from 'ngx-cookieconsent';

import { CookieService } from 'ngx-cookie-service';

const cookieConfig: NgcCookieConsentConfig = {
  cookie: {
    domain: 'bernardinoantonio.ao',
    secure: true,
  },

  position: 'bottom-left',

  theme: 'classic',

  palette: {
    popup: {
      background: '#ffffff',
      text: '#10262b',
      link: '#012933'
    },

    button: {
      background: '#012933',
      text: '#ffffff'
    }
  },

  type: 'opt-in',

  content: {
    message: 'Usamos cookies para melhorar a sua experiência e analisar o tráfego do site. Pode alterar as suas preferências a qualquer momento.',
    allow: 'Aceitar',
    dismiss: 'Aceitar',
    deny: 'Recusar',
    link: 'Saiba mais',
    href: '/politica-de-privacidade',
    policy: '<i class="fa fa-cookie"></i>'
  },

  compliance: {
    optin: 'button button-primary',
    optout: 'button button-secondary'
  },

  autoOpen: true
};

export const appConfig: ApplicationConfig = {
  providers: [

    provideZoneChangeDetection({
      eventCoalescing: true
    }),

    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'top',
        anchorScrolling: 'enabled'
      })
    ),

    provideHttpClient(
      withFetch()
    ),

    importProvidersFrom(
      NgcCookieConsentModule.forRoot(cookieConfig)
    ),

    CookieService
  ]
};
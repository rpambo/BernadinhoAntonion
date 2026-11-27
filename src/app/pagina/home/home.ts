import { Component, OnInit } from '@angular/core';
import { Footer } from '../../components/footer/footer';
import { Meta, Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { Estatistica } from '../../components/sobre-dr-bernardino/estatistica';
import { P7 } from '../../components/p7/p7';
import { GestaoSecao } from '../../components/portifolio/gestao-secao';
import { PalestraCta } from '../../components/palestra-cta/palestra-cta';
import { Radio } from '../../components/radio/radio';
import { P7Existe } from '../../components/podacast-section/p7-existe';
import { Contacto } from '../../components/servico/contacto';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-home',

  imports: [
    Navbar,
    Footer,
    CommonModule,
    Estatistica,
    P7,
    GestaoSecao,
    PalestraCta,
    Radio,
    P7Existe,
    Contacto
  ],

  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  constructor(
    private meta: Meta,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    this.setMetaTags();
    this.addStructuredData();
  }

  /*
   * =====================================================
   * SEO META TAGS
   * =====================================================
   */

  private setMetaTags(): void {

    /*
     * BASIC SEO
     */

    this.titleService.setTitle(
      'Dr. Bernardino António | Medicina do Trabalho e Saúde Mental | Angola'
    );

    this.meta.updateTag({
      name: 'description',
      content:
        'Dr. Bernardino António é Médico Especialista em Medicina do Trabalho, Coach e Treinador de Inteligência Emocional, com 16 anos de experiência em saúde mental, gestão do stress, bem-estar e qualidade de vida no trabalho em Angola.'
    });

    this.meta.updateTag({
      name: 'author',
      content: 'Dr. Bernardino António'
    });

    this.meta.updateTag({
      name: 'robots',
      content:
        'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    });


    /*
     * =================================================
     * CANONICAL
     * =================================================
     */

    this.updateCanonical(
      'https://bernardinoantonio.ao/'
    );


    /*
     * =================================================
     * OPEN GRAPH
     * =================================================
     */

    this.meta.updateTag({
      property: 'og:title',
      content:
        'Dr. Bernardino António | Medicina do Trabalho e Saúde Mental'
    });

    this.meta.updateTag({
      property: 'og:description',
      content:
        'Médico Especialista em Medicina do Trabalho, Coach e Treinador de Inteligência Emocional, com 16 anos de experiência em saúde mental, gestão do stress e bem-estar corporativo.'
    });

    this.meta.updateTag({
      property: 'og:type',
      content: 'website'
    });

    this.meta.updateTag({
      property: 'og:url',
      content:
        'https://bernardinoantonio.ao/'
    });

    this.meta.updateTag({
      property: 'og:site_name',
      content:
        'Dr. Bernardino António'
    });

    this.meta.updateTag({
      property: 'og:locale',
      content:
        'pt_AO'
    });

    this.meta.updateTag({
      property: 'og:image',
      content:
        'https://bernardinoantonio.ao/imagens/bernadino-antonio.png'
    });

    this.meta.updateTag({
      property: 'og:image:secure_url',
      content:
        'https://bernardinoantonio.ao/imagens/bernadino-antonio.png'
    });

    this.meta.updateTag({
      property: 'og:image:type',
      content:
        'image/png'
    });

    this.meta.updateTag({
      property: 'og:image:width',
      content:
        '1200'
    });

    this.meta.updateTag({
      property: 'og:image:height',
      content:
        '630'
    });

    this.meta.updateTag({
      property: 'og:image:alt',
      content:
        'Dr. Bernardino António'
    });


    /*
     * =================================================
     * TWITTER / X
     * =================================================
     */

    this.meta.updateTag({
      name: 'twitter:card',
      content:
        'summary_large_image'
    });

    this.meta.updateTag({
      name: 'twitter:title',
      content:
        'Dr. Bernardino António | Medicina do Trabalho e Saúde Mental'
    });

    this.meta.updateTag({
      name: 'twitter:description',
      content:
        'Médico Especialista em Medicina do Trabalho, Coach e Treinador de Inteligência Emocional, com 16 anos de experiência.'
    });

    this.meta.updateTag({
      name: 'twitter:image',
      content:
        'https://bernardinoantonio.ao/imagens/bernadino-antonio.png'
    });

    this.meta.updateTag({
      name: 'twitter:image:alt',
      content:
        'Dr. Bernardino António'
    });


    /*
     * =================================================
     * LOCAL SEO
     * =================================================
     */

    this.meta.updateTag({
      name: 'geo.region',
      content:
        'AO-LUA'
    });

    this.meta.updateTag({
      name: 'geo.placename',
      content:
        'Luanda'
    });

    this.meta.updateTag({
      name: 'geo.position',
      content:
        '-8.839988;13.289437'
    });

    this.meta.updateTag({
      name: 'ICBM',
      content:
        '-8.839988, 13.289437'
    });
  }


  /*
   * =====================================================
   * CANONICAL
   * =====================================================
   */

  private updateCanonical(url: string): void {

    let canonical =
      document.querySelector(
        'link[rel="canonical"]'
      ) as HTMLLinkElement | null;

    if (!canonical) {

      canonical =
        document.createElement('link');

      canonical.setAttribute(
        'rel',
        'canonical'
      );

      document.head.appendChild(
        canonical
      );
    }

    canonical.setAttribute(
      'href',
      url
    );
  }


  /*
   * =====================================================
   * STRUCTURED DATA / JSON-LD
   * =====================================================
   */

  private addStructuredData(): void {


    /*
     * =================================================
     * PERSON
     * =================================================
     *
     * Entidade principal:
     * Dr. Bernardino António
     */

    const personSchema = {

      '@context':
        'https://schema.org',

      '@type':
        'Person',

      '@id':
        'https://bernardinoantonio.ao/#person',

      name:
        'Dr. Bernardino António',

      url:
        'https://bernardinoantonio.ao/',

      image:
        'https://bernardinoantonio.ao/imagens/bernadino-antonio.png',

      jobTitle:
        'Médico Especialista em Medicina do Trabalho',

      description:
        'Médico Especialista em Medicina do Trabalho, Coach e Treinador de Inteligência Emocional, Treinador de Gestão do Stress e promotor da saúde mental no trabalho, com 16 anos de experiência em intervenções corporativas.',


      /*
       * LOCALIZAÇÃO
       */

      address: {

        '@type':
          'PostalAddress',

        addressLocality:
          'Luanda',

        addressCountry:
          'AO'
      },


      /*
       * ÁREAS DE CONHECIMENTO
       */

      knowsAbout: [

        'Medicina do Trabalho',

        'Saúde Mental no Trabalho',

        'Inteligência Emocional',

        'Gestão do Stress',

        'Gestão do Stress Ocupacional',

        'Bem-estar Corporativo',

        'Qualidade de Vida no Trabalho',

        'Felicidade Corporativa',

        'Desenvolvimento Humano',

        'Produtividade Humana',

        'Saúde Ocupacional',

        'Burnout'
      ],


      /*
       * OCUPAÇÃO
       */

      hasOccupation: {

        '@type':
          'Occupation',

        name:
          'Médico Especialista em Medicina do Trabalho'
      },


      /*
       * FORMAÇÃO
       */

      alumniOf: {

        '@type':
          'CollegeOrUniversity',

        name:
          'Universidade Nova de Lisboa'
      },


      /*
       * ASSOCIAÇÃO PROFISSIONAL
       */

      memberOf: {

        '@type':
          'Organization',

        name:
          'International Stress Management Association'
      },


      /*
       * =================================================
       * RELAÇÕES PROFISSIONAIS
       * =================================================
       */

      worksFor: [

        {

          '@type':
            'Organization',

          '@id':
            'https://gestdreams.com/#organization',

          name:
            'GestDreams',

          url:
            'https://gestdreams.com/'
        },

        {

          '@type':
            'Organization',

          '@id':
            'https://ondabrancaangola.com/#organization',

          name:
            'Movimento Onda Branca',

          url:
            'https://ondabrancaangola.com/'
        }
      ],


      /*
       * =================================================
       * REDES SOCIAIS OFICIAIS
       * =================================================
       *
       * SUBSTITUIR pelas URLs reais.
       *
       * sameAs deve conter perfis que representem
       * oficialmente o Dr. Bernardino António.
       */

      sameAs: [
        'https://www.linkedin.com/in/bernardino-antonio-12a18896/',

        'https://www.instagram.com/bernardino_antonio_oficial/',

        'https://www.youtube.com/@bernardino_antonio',

        'https://www.tiktok.com/@bernardino.f..ant'
      ]
    };


    /*
     * =================================================
     * GESTDREAMS
     * =================================================
     */

    const gestDreamsSchema = {

      '@context':
        'https://schema.org',

      '@type':
        'Organization',

      '@id':
        'https://gestdreams.com/#organization',

      name:
        'GestDreams',

      url:
        'https://gestdreams.com/',

      employee: {

        '@id':
          'https://bernardinoantonio.ao/#person'
      }
    };


    /*
     * =================================================
     * MOVIMENTO ONDA BRANCA
     * =================================================
     */

    const ondaBrancaSchema = {

      '@context':
        'https://schema.org',

      '@type':
        'Organization',

      '@id':
        'https://ondabrancaangola.com/#organization',

      name:
        'Movimento Onda Branca',

      url:
        'https://ondabrancaangola.com/',

      description:
        'Movimento focado na promoção da saúde mental, bem-estar, qualidade de vida e desenvolvimento humano no contexto corporativo.',

      employee: {

        '@id':
          'https://bernardinoantonio.ao/#person'
      }
    };


    /*
     * =================================================
     * WEBSITE
     * =================================================
     */

    const websiteSchema = {

      '@context':
        'https://schema.org',

      '@type':
        'WebSite',

      '@id':
        'https://bernardinoantonio.ao/#website',

      name:
        'Dr. Bernardino António',

      url:
        'https://bernardinoantonio.ao/',

      description:
        'Site oficial do Dr. Bernardino António, Médico Especialista em Medicina do Trabalho, Coach e Treinador de Inteligência Emocional.',

      inLanguage:
        'pt-AO',

      publisher: {

        '@id':
          'https://bernardinoantonio.ao/#person'
      }
    };


    /*
     * =================================================
     * INSERIR JSON-LD
     * =================================================
     */

    this.insertStructuredData(
      'person-schema',
      personSchema
    );

    this.insertStructuredData(
      'gestdreams-schema',
      gestDreamsSchema
    );

    this.insertStructuredData(
      'onda-branca-schema',
      ondaBrancaSchema
    );

    this.insertStructuredData(
      'website-schema',
      websiteSchema
    );
  }


  /*
   * =====================================================
   * INSERIR STRUCTURED DATA NO HEAD
   * =====================================================
   */

  private insertStructuredData(
    id: string,
    data: object
  ): void {

    const existingScript =
      document.getElementById(id);

    if (existingScript) {

      existingScript.remove();
    }


    const script =
      document.createElement('script');

    script.id =
      id;

    script.type =
      'application/ld+json';

    script.text =
      JSON.stringify(data);

    document.head.appendChild(
      script
    );
  }
}
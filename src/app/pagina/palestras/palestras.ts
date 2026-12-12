import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Footer } from '../../components/footer/footer';
import { Navbar } from '../../components/navbar/navbar';
import { PalestraCta } from '../../components/palestra-cta/palestra-cta';
import { GestaoSecao } from '../../components/portifolio/gestao-secao';

@Component({
  selector: 'app-palestras',
  standalone: true,
  imports: [Navbar, GestaoSecao, PalestraCta, Footer],
  templateUrl: './palestras.html',
  styleUrl: './palestras.css',
})
export class Palestras implements OnInit {
  constructor(
    private meta: Meta,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    const title = 'Palestras e Formações | Dr. Bernardino António';
    const description =
      'Palestras e formações do Dr. Bernardino António sobre saúde emocional, liderança, propósito e bem-estar no trabalho.';
    const url = 'https://bernardinoantonio.ao/palestras';

    this.titleService.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }

    canonical.href = url;
  }
}

import { Component } from '@angular/core';

@Component({
  selector: 'app-politica-privacidade',
  standalone: true,
  imports: [],
  template: `
    <a class="skip-link" href="#conteudo">Saltar para o conteúdo</a>

    <header class="legal-header">
      <div class="uk-container">
        <a href="/" aria-label="Voltar ao início">
          <img src="imagens/logo-bernadardino.svg" width="128" alt="Bernardino António">
        </a>
      </div>
    </header>

    <main id="conteudo" class="legal-page">
      <div class="uk-container">
        <p class="eyebrow">Privacidade</p>
        <h1 class="section-title">Política de Privacidade e Cookies</h1>
        <p class="section-lead">
          Este site utiliza cookies apenas para compreender a utilização do site e memorizar
          as suas preferências de consentimento.
        </p>

        <div class="legal-page__card">
          <h2>O que guardamos</h2>
          <p>
            O consentimento dado no aviso de cookies é guardado no seu navegador para não
            voltar a ser apresentado. Com autorização, utilizamos o Google Analytics para
            recolher dados estatísticos agregados sobre a visitação.
          </p>

          <h2>Como alterar a sua escolha</h2>
          <p>
            Pode limpar os dados de navegação do navegador ou desativar cookies nas
            definições de privacidade. Ao fazê-lo, o aviso de consentimento volta a aparecer.
          </p>

          <h2>Contacto</h2>
          <p>
            Para questões sobre privacidade, fale com a equipa através do
            <a href="https://wa.me/244945348723" target="_blank" rel="noopener noreferrer">WhatsApp</a>.
          </p>
        </div>

        <a class="btn btn--ghost legal-page__back" href="/">Voltar ao início</a>
      </div>
    </main>

    <footer class="legal-footer">
      © {{ ano }} Bernardino António · Todos os direitos reservados.
    </footer>
  `,
  styles: `
    .legal-header {
      background: var(--ink-800);
      border-bottom: 1px solid var(--line-dark);
    }

    .legal-header .uk-container {
      display: flex;
      min-height: var(--header-height);
      align-items: center;
    }

    .legal-page {
      padding-block: 5rem 6rem;
      background: var(--ink-800);
    }

    .legal-page .section-title,
    .legal-page .section-lead {
      margin-inline: auto;
      text-align: center;
    }

    .legal-page .eyebrow {
      justify-content: center;
    }

    .legal-page__card {
      max-width: 780px;
      margin: 48px auto 0;
      padding: clamp(24px, 5vw, 40px);
      border: 1px solid var(--line-dark);
      border-radius: var(--radius-md);
      background: var(--ink-700);
    }

    .legal-page__card h2 {
      margin: 28px 0 10px;
      color: var(--sand-300);
      font-size: 1.1rem;
    }

    .legal-page__card h2:first-child {
      margin-top: 0;
    }

    .legal-page__card p {
      color: var(--on-dark-muted);
      line-height: 1.8;
    }

    .legal-page__card a {
      color: var(--sand-300);
    }

    .legal-page__back {
      display: flex;
      width: fit-content;
      margin: 32px auto 0;
    }

    .legal-footer {
      padding: 22px 16px;
      border-top: 1px solid var(--line-dark);
      background: var(--ink-900);
      color: var(--on-dark-muted);
      font-size: 0.82rem;
      text-align: center;
    }
  `
})
export class PoliticaPrivacidade {
  readonly ano = new Date().getFullYear();
}

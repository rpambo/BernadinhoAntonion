import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  PLATFORM_ID,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

const NUMERO_WHATSAPP = '244945348723';

type Contacto = {
  nome: string;
  numero: string;
  assunto: string;
  mensagem: string;
};

@Component({
  selector: 'app-whatsapp-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './whatsapp-form.html',
  styleUrl: './whatsapp-form.css',
})
export class WhatsappForm {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly campoNome = viewChild<ElementRef<HTMLInputElement>>('campoNomeInput');

  readonly aberto = signal(false);
  readonly enviado = signal(false);
  readonly linkWhatsapp = signal('');

  contacto: Contacto = { nome: '', numero: '', assunto: '', mensagem: '' };

  @HostListener('document:keydown.escape')
  fecharComEscape(): void {
    this.fechar();
  }

  alternar(): void {
    if (this.aberto()) {
      this.fechar();
    } else {
      this.abrir();
    }
  }

  abrir(): void {
    this.aberto.set(true);
    setTimeout(() => this.campoNome()?.nativeElement.focus());
  }

  fechar(): void {
    this.aberto.set(false);
  }

  editar(): void {
    this.enviado.set(false);
    setTimeout(() => this.campoNome()?.nativeElement.focus());
  }

  enviar(formulario: NgForm): void {
    if (formulario.invalid) {
      formulario.control.markAllAsTouched();
      return;
    }

    const { nome, numero, assunto, mensagem } = this.contacto;
    const texto = [
      `Olá! O meu nome é ${nome.trim()}.`,
      '',
      `Assunto: ${assunto.trim()}`,
      '',
      mensagem.trim(),
      '',
      `Telemóvel: ${numero.trim()}`,
    ].join('\n');

    this.linkWhatsapp.set(
      `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(texto)}`,
    );
    this.enviado.set(true);
    this.abrirWhatsapp();
  }

  abrirWhatsapp(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (!this.linkWhatsapp()) return;

    window.open(this.linkWhatsapp(), '_blank', 'noopener,noreferrer');
  }
}

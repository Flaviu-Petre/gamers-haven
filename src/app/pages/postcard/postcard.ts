import {
  Component,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { map, timer } from 'rxjs';
import { GAMES_CATALOG } from '../../data/games.data';
import { AudioService } from '../../services/audio.service';
import { PostcardPreviewComponent } from './postcard-preview/postcard-preview';
import { MESSAGE_LIMITS, NAME_LIMITS, NAME_PATTERN, trimmedText } from './postcard.validators';

type PostcardStatus = 'editing' | 'sending' | 'sent';
type FieldName = 'lastName' | 'firstName' | 'message';

const FIELD_LABELS: Record<FieldName, string> = {
  lastName: 'Nume',
  firstName: 'Prenume',
  message: 'Mesaj',
};

/** Durata trimiterii simulate (aplicația nu are backend). */
const SEND_DELAY_MS = 1000;

/**
 * Pagina Postcard ("Vedere / Scrisoare digitală").
 *
 * Responsabil: Membru 3
 * - Formular interactiv cu Nume, Prenume, Mesaj și previzualizare live a vederii.
 * - Stări și validări dinamice (butonul "Trimitere" este dezactivat până la completarea corectă).
 * - Oprirea automată a muzicii de fundal (prin AudioService.stop()) la accesarea paginii.
 *
 * Integrare cu rutarea (Membru 2):
 * - Primește automat query param-ul `?game=<Titlu>` prin `withComponentInputBinding()`.
 */
@Component({
  selector: 'app-postcard',
  imports: [ReactiveFormsModule, RouterLink, PostcardPreviewComponent],
  templateUrl: './postcard.html',
  styleUrl: './postcard.css',
})
export class PostcardComponent {
  /** Titlul jocului pre-selectat din galerie via /postcard?game=... (Membru 2 -> Membru 3) */
  readonly game = input<string | undefined>(undefined);

  private readonly destroyRef = inject(DestroyRef);
  private readonly formBuilder = inject(NonNullableFormBuilder);
  private readonly newPostcardButton =
    viewChild<ElementRef<HTMLButtonElement>>('newPostcardButton');

  protected readonly messageMax = MESSAGE_LIMITS.max;

  protected readonly form = this.formBuilder.group({
    lastName: ['', trimmedText(NAME_LIMITS, NAME_PATTERN)],
    firstName: ['', trimmedText(NAME_LIMITS, NAME_PATTERN)],
    message: ['', trimmedText(MESSAGE_LIMITS)],
  });

  /** Valorile formularului ca semnal, ca interfața să se actualizeze și fără zone.js. */
  protected readonly formValue = toSignal(
    this.form.valueChanges.pipe(map(() => this.form.getRawValue())),
    { initialValue: this.form.getRawValue() },
  );

  protected readonly status = signal<PostcardStatus>('editing');

  /** Doar titlurile din catalog sunt acceptate; alte valori din URL sunt ignorate. */
  protected readonly selectedGame = computed(() =>
    GAMES_CATALOG.find((entry) => entry.title === this.game()),
  );

  protected readonly messageLength = computed(() => this.formValue().message.trim().length);

  protected readonly invalidFields = computed(() => {
    this.formValue(); // dependență: validitatea se recalculează la fiecare modificare
    return (Object.keys(FIELD_LABELS) as FieldName[])
      .filter((name) => this.form.controls[name].invalid)
      .map((name) => FIELD_LABELS[name]);
  });

  protected readonly canSend = computed(
    () => this.status() === 'editing' && this.invalidFields().length === 0,
  );

  constructor() {
    // Cerință: muzica de fundal se oprește automat la intrarea pe /postcard.
    inject(AudioService).stop();

    // Reacționează la schimbarea jocului din URL, inclusiv când pagina este deja deschisă.
    effect(() => {
      this.selectedGame();
      untracked(() => {
        if (this.status() === 'sent') {
          this.startNewPostcard();
        } else if (this.status() === 'editing') {
          this.applySuggestedMessage();
        }
      });
    });

    // După trimitere, formularul dispare: mutăm focusul pe următoarea acțiune.
    effect(() => this.newPostcardButton()?.nativeElement.focus({ preventScroll: true }));
  }

  /** Mesajul de eroare al unui câmp, afișat doar după ce utilizatorul a trecut prin el. */
  protected errorFor(name: FieldName): string | null {
    const control = this.form.controls[name];
    if (!control.touched || !control.errors) {
      return null;
    }

    const label = FIELD_LABELS[name];
    const limits = name === 'message' ? MESSAGE_LIMITS : NAME_LIMITS;

    if (control.errors['required']) {
      return `Câmpul „${label}” este obligatoriu.`;
    }
    if (control.errors['pattern']) {
      return `Câmpul „${label}” poate conține doar litere, spații, cratimă sau apostrof.`;
    }
    if (control.errors['minlength']) {
      return `Câmpul „${label}” trebuie să aibă cel puțin ${limits.min} caractere.`;
    }
    return `Câmpul „${label}” poate avea cel mult ${limits.max} de caractere.`;
  }

  protected send(): void {
    if (!this.canSend()) {
      this.form.markAllAsTouched();
      return;
    }

    this.status.set('sending');
    timer(SEND_DELAY_MS)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.status.set('sent'));
  }

  protected startNewPostcard(): void {
    this.form.reset();
    this.status.set('editing');
    this.applySuggestedMessage();
  }

  /** Propune un mesaj pentru jocul selectat, fără a suprascrie textul scris de utilizator. */
  private applySuggestedMessage(): void {
    const control = this.form.controls.message;
    if (control.dirty) {
      return;
    }

    const game = this.selectedGame();
    control.setValue(
      game
        ? `Salut! Îți recomand să încerci „${game.title}”, l-am descoperit pe Gamer's Haven.`
        : '',
    );
  }
}

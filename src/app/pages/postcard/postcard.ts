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
  lastName: 'Last name',
  firstName: 'First name',
  message: 'Message',
};

/** Duration of the simulated send (the app has no backend). */
const SEND_DELAY_MS = 1000;

/**
 * Postcard page ("Digital postcard / letter").
 *
 * Owner: Member 3
 * - Interactive form with Last name, First name, Message and a live postcard preview.
 * - Dynamic states and validation (the "Send" button stays disabled until the form is filled in correctly).
 * - Background music stops automatically (via AudioService.stop()) when the page is opened.
 *
 * Routing integration (Member 2):
 * - Automatically receives the `?game=<Title>` query param via `withComponentInputBinding()`.
 */
@Component({
  selector: 'app-postcard',
  imports: [ReactiveFormsModule, RouterLink, PostcardPreviewComponent],
  templateUrl: './postcard.html',
  styleUrl: './postcard.css',
})
export class PostcardComponent {
  /** Title of the game pre-selected from the gallery via /postcard?game=... (Member 2 -> Member 3) */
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

  /** The form values as a signal, so the UI updates even without zone.js. */
  protected readonly formValue = toSignal(
    this.form.valueChanges.pipe(map(() => this.form.getRawValue())),
    { initialValue: this.form.getRawValue() },
  );

  protected readonly status = signal<PostcardStatus>('editing');

  /** Only titles from the catalog are accepted; other values from the URL are ignored. */
  protected readonly selectedGame = computed(() =>
    GAMES_CATALOG.find((entry) => entry.title === this.game()),
  );

  protected readonly messageLength = computed(() => this.formValue().message.trim().length);

  protected readonly invalidFields = computed(() => {
    this.formValue(); // dependency: validity is recomputed on every change
    return (Object.keys(FIELD_LABELS) as FieldName[])
      .filter((name) => this.form.controls[name].invalid)
      .map((name) => FIELD_LABELS[name]);
  });

  protected readonly canSend = computed(
    () => this.status() === 'editing' && this.invalidFields().length === 0,
  );

  constructor() {
    // Requirement: background music stops automatically when entering /postcard.
    inject(AudioService).stop();

    // React to the game changing in the URL, including when the page is already open.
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

    // After sending, the form disappears: move focus to the next action.
    effect(() => this.newPostcardButton()?.nativeElement.focus({ preventScroll: true }));
  }

  /** A field's error message, shown only after the user has visited the field. */
  protected errorFor(name: FieldName): string | null {
    const control = this.form.controls[name];
    if (!control.touched || !control.errors) {
      return null;
    }

    const label = FIELD_LABELS[name];
    const limits = name === 'message' ? MESSAGE_LIMITS : NAME_LIMITS;

    if (control.errors['required']) {
      return `The "${label}" field is required.`;
    }
    if (control.errors['pattern']) {
      return `The "${label}" field can only contain letters, spaces, hyphens or apostrophes.`;
    }
    if (control.errors['minlength']) {
      return `The "${label}" field must be at least ${limits.min} characters long.`;
    }
    return `The "${label}" field can be at most ${limits.max} characters long.`;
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

  /** Suggests a message for the selected game without overwriting text the user wrote. */
  private applySuggestedMessage(): void {
    const control = this.form.controls.message;
    if (control.dirty) {
      return;
    }

    const game = this.selectedGame();
    control.setValue(
      game
        ? `Hi! I recommend you try "${game.title}", I discovered it on Gamer's Haven.`
        : '',
    );
  }
}

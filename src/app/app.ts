import { Component, signal, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { isProtocolNameValid } from './protocol.validation';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Radiology Protocol Manager');

  protected readonly protocolName = signal('');
  protected readonly isSubmitted = signal(false);
  submit(): void {
    this.isSubmitted.set(true);
    this.title.set('Submitted');
  }
  reset(): void {
    this.protocolName.set('');
    this.isSubmitted.set(false);
    this.title.set('Radiology Protocol Manager');
  }

  onNameChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.protocolName.set(input.value);
    this.isSubmitted.set(false);
  }

  protected readonly isValid = computed(() => isProtocolNameValid(this.protocolName()));
}

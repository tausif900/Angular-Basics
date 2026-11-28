import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.component.html',
  styleUrl: './signals.component.css',
})
export class SignalsComponent {
  // Create a signal
  count = signal(0);

  double = computed(() => this.count() * 2);

  increment() {
    this.count.set(this.count() + 1);
  }

  decrement() {
    this.count.set(this.count() - 1);
  }

  substract10() {
    this.count.update((v) => v - 10);
  }

  constructor() {
    effect(() => console.log('Hello', this.count()));
  }
}

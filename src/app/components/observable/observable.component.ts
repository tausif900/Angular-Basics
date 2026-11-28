import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { subscribe } from 'diagnostics_channel';
import { from, interval, Observable, of } from 'rxjs';

@Component({
  selector: 'app-observable',
  imports: [CommonModule],
  templateUrl: './observable.component.html',
  styleUrl: './observable.component.css',
})
export class ObservableComponent {
  data: any[] = [];

  observable = new Observable((subscriber) => {
    setTimeout(() => {
      subscriber.next(12);
    }, 1000);
    setTimeout(() => {
      subscriber.next(14);
    }, 2000);
    // setTimeout(() => {
    //   subscriber.error('something went wrong');
    // }, 5000);
    setTimeout(() => {
      subscriber.next(13);
    }, 3000);
    setTimeout(() => {
      subscriber.complete();
    }, 3000);
  });

  getData1() {
    this.observable.subscribe({
      next: (value) => {
        this.data.push(value);
      },
      error: (error) => {
        console.log(error);
      },
      complete: () => {
        console.log('completed');
      },
    });
  }

  getData2() {
    this.data = [];
    // from observable banake hume observable return krta h and uspe hum subscribe lagate hai
    from([12, 14, 19, 20]).subscribe({
      next: (v) => {
        this.data.push(v);
      },
    });
  }

  getData3() {
    this.data = [];
    // from observable banake hume observable return krta h and uspe hum subscribe lagate hai
    from('Hello').subscribe({
      next: (v) => {
        this.data.push(v);
      },
    });
  }

  getData4() {
    this.data = [];
    // from observable banake hume observable return krta h and uspe hum subscribe lagate hai
    of('Hello', 'Bye').subscribe({
      next: (v) => {
        this.data.push(v);
      },
    });
  }

  getData5() {
    const subscribe = interval(1000).subscribe({
      next: (v) => {
        this.data.push(v);
      },
    });

    setTimeout(() => {
      subscribe.unsubscribe();
    }, 3000);
  }
}

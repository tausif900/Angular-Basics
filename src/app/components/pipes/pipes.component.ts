import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { WelcomePipe } from '../../pipes/welcome.pipe';

@Component({
  selector: 'app-pipes',
  imports: [CommonModule,WelcomePipe],
  templateUrl: './pipes.component.html',
  styleUrl: './pipes.component.css',
})
export class PipesComponent {
  sentence = 'Welcome to learn Angular ';
  salary = 70000;
  curDate = new Date();

  student = {
    id: 101,
    name: 'tausif',
    marks: 60,
  };
}

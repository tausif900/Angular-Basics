import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-handling-2',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './form-handling-2.component.html',
  styleUrl: './form-handling-2.component.css',
})
export class FormHandling2Component {
  formGroup!: FormGroup;

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit() {
    this.formGroup = this.formBuilder.group({
      name: ['Tausif'],
      age: [12],
      password: ['tausif@900'],
      email: ['ansaritausif9268@gmail.com'],
    });
  }

  onSubmit() {
    console.log('Form SUbmitted', this.formGroup);
  }
}

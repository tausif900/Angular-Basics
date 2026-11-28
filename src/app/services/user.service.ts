import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor() {}

  getUsers() {
    return [
      { name: 'Tausif', age: 23 },
      { name: 'Saif', age: 17 },
    ];
  }
}

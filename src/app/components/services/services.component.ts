import { Component, inject } from '@angular/core';
import { UserService } from '../../services/user.service';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-services',
  imports: [CommonModule, FormsModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css',
  providers: [ProductService],
})
export class ServicesComponent {
  userService = inject(UserService);

  constructor(private productService: ProductService) {}

  getUsers() {
    return this.userService.getUsers();
  }

  getProducts() {
    return this.productService.getProducts();
  }
}

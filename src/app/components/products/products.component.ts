import { Component } from '@angular/core';
import { Product, ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [CommonModule, RouterLink],
  providers: [ProductService],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {
  products: Product[] = [];

  constructor(
    private productService: ProductService,
    private activatedRoute: ActivatedRoute,
  ) {}

  ngOnInit() {
    this.activatedRoute.queryParams.subscribe({
      next: (value) => {
        this.productService.fecthProducts().subscribe({
          next: (products) => {
            this.products = products.filter((p) => {
              return p.category == value['category'];
            });
          },
          error: (error) => {
            console.log(error);
          },
        });
      },
    });
  }
}

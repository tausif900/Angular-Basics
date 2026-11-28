import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { log } from 'console';
import { Product, ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-detail',
  imports: [],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.css',
})
export class ProductDetailComponent {
  constructor(
    private activatedRoute: ActivatedRoute,
    private productService: ProductService,
  ) {}

  product!: Product;

  ngOnInit() {
    this.activatedRoute.params.subscribe({
      next: (value) => {
        this.productService.fetchProductById(value['id']).subscribe({
          next: (data) => {
            this.product = data;
          },
        });
      },
    });
  }
}

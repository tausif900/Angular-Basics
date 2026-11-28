import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { DatabindingComponent } from './components/databinding/databinding.component';
import { ServicesComponent } from './components/services/services.component';
import { PipesComponent } from './components/pipes/pipes.component';
import { DirectivesComponent } from './components/directives/directives.component';
import { CategoryComponent } from './components/category/category.component';
import { ObservableComponent } from './components/observable/observable.component';
import { FormHandling1Component } from './components/form-handling-1/form-handling-1.component';
import { FormHandling2Component } from './components/form-handling-2/form-handling-2.component';
import { ProductsComponent } from './components/products/products.component';
import { ProductDetailComponent } from './components/product-detail/product-detail.component';
import { authGuardGuard } from './quards/auth-guard.guard';
import { BookComponent } from './components/book/book.component';
import { BookdetailsComponent } from './components/bookdetails/bookdetails.component';
import { AddbookComponent } from './components/addbook/addbook.component';
import { authChildGuard } from './guards/auth-child.guard';
import { ProfileComponent } from './components/profile/profile.component';
import { authDeactivateGuard } from './guards/auth-deactivate.guard';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { AdminComponent } from './components/admin/admin.component';
import { authMatchGuard } from './guards/auth-match.guard';
import { SignalsComponent } from './components/signals/signals.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'data-binding',
    component: DatabindingComponent,
    canActivate: [authGuardGuard],
  },
  { path: 'services', component: ServicesComponent },
  { path: 'pipes', component: PipesComponent },
  { path: 'directives', component: DirectivesComponent },
  { path: 'categories', component: CategoryComponent },
  { path: 'observable', component: ObservableComponent },
  { path: 'observable', component: ObservableComponent },
  { path: 'form-handling-1', component: FormHandling1Component },
  { path: 'form-handling-2', component: FormHandling2Component },
  { path: 'products', component: ProductsComponent },
  // { path: 'product-detail/:id', component: ProductDetailComponent },
  {
    path: 'books',
    component: BookComponent,
    canActivateChild: [authChildGuard],
    children: [
      { path: 'detail', component: BookdetailsComponent },
      { path: 'add-book', component: AddbookComponent },
    ],
  },
  {
    path: 'profile',
    component: ProfileComponent,
    canDeactivate: [authDeactivateGuard],
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./components/admin/admin.component').then(
        (c) => c.AdminComponent,
      ),
    canMatch: [authMatchGuard],
  },
  { path: 'signals', component: SignalsComponent },
  { path: '**', component: NotFoundComponent },
];

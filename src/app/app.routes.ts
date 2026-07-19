import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './Components/page-not-found/page-not-found.component';
import { HomepageComponent } from './Components/homepage/homepage.component';
import { AboutComponent } from './Components/about/about.component';
import { SignupComponent } from './Components/signup/signup.component';
import { LoginComponent } from './Components/login/login.component';
import { authGuard } from './guards/auth.guard';
import { VerifyEmailComponent } from './Components/verify-email/verify-email.component';



export const routes: Routes = [

  {
    path: '',
    component: HomepageComponent,
    canActivate: [authGuard]
  },

  {
    path: 'about',
    component: AboutComponent,
    canActivate: [authGuard]
  },

  {
    path: 'home/:city',
    component: HomepageComponent,
    canActivate: [authGuard]
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'signup',
    component: SignupComponent
  },

  {
    path: 'verify-email',
    component: VerifyEmailComponent
  },

  {
    path: '**',
    component: PageNotFoundComponent
  }
];

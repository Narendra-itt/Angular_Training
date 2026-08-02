import { Routes } from '@angular/router';
import { PageNotFoundComponent } from './Components/page-not-found/page-not-found.component';
import { HomepageComponent } from './Components/homepage/homepage.component';
import { AboutComponent } from './Components/about/about.component';



export const routes: Routes = [
   
    // {path: '' , component: HomepageComponent},
    {path: 'about' , component: AboutComponent},
    {
    path:'home/:city',
    component: HomepageComponent
  },

  {
    path:'',
    redirectTo:'home/Jaipur',
    pathMatch:'full'
  },

    {path: '**' , component: PageNotFoundComponent},
];

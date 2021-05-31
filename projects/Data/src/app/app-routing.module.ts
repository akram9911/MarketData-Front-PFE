import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SidebarComponent } from './sidebar/sidebar.component';
import { HomeComponent } from './home/home.component';
import { HomeComponent as PricingDataHomeComponent} from '../../../PricingData/src/app/home/home.component';
import { SidebarComponent as PricingDataSidebarComponent} from '../../../PricingData/src/app/sidebar/sidebar.component';


const routes: Routes = [
  {
    path: "data-sidebar",
    component: SidebarComponent
  },
  {
    path: "data/home",
    children : [
      {
        path : '',
        component : HomeComponent,
      },
      {
        path : '',
        component : SidebarComponent,
        outlet : 'sidebar'
      }
    ]
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }

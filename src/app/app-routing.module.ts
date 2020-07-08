import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { PricingDataSharedModule } from "projects/PricingData/src/app/app.module";
import { QuantitativeResearchSharedModule } from "projects/QuantitativeResearch/src/app/app.module";
import { SidebarComponent as PDSidebar } from "projects/PricingData/src/app/sidebar/sidebar.component";
import { SidebarComponent as QRSidebar } from "projects/QuantitativeResearch/src/app/sidebar/sidebar.component";
import { SidebarComponent as DSidebar } from "projects/Data/src/app/sidebar/sidebar.component";
import { SidebarComponent as RSidebar } from "projects/ReferentialData/src/app/sidebar/sidebar.component";
import { SidebarComponent as MDSidebar } from "projects/MarketData/src/app/sidebar/sidebar.component";
import { SidebarComponent as DealsSidebar } from "projects/Deals/src/app/sidebar/sidebar.component";
import { SidebarComponent as SecuritySidebar } from "projects/Security/src/app/sidebar/sidebar.component";
import { SidebarComponent as DocumentationSidebar } from "projects/Documentation/src/app/sidebar/sidebar.component";
import { SidebarComponent  } from "projects/apps/src/app/sidebar/sidebar.component";
import { HomeComponent as DocumentationHomeComponent } from "./domains/documentation/home/home.component";
import { AppsSharedModule } from "projects/apps/src/app/app.module";
import { DataSharedModule } from "projects/Data/src/app/app.module";
import { ReferentialDataSharedModule } from "projects/ReferentialData/src/app/app.module";
import { NotAuthorizedComponent } from './auth/components/not-authorized/not-authorized.component';
import { MarketDataSharedModule } from 'projects/MarketData/src/app/app.module';
import { DealsSharedModule } from 'projects/Deals/src/app/app.module';
import { SecuritySharedModule } from 'projects/Security/src/app/app.module';
import { NotFoundComponent } from './core/ui/components/not-found/not-found.component';
import { DocumentationSharedModule } from 'projects/Documentation/src/app/app.module';
import { HomeComponent } from './modules/main/components/home/home.component';
import { LoginComponent } from './auth/components/login/login.component';

const routes: Routes = [
  {
    path: "pricing-data",
    loadChildren:
      "../../projects/PricingData/src/app/app.module#PricingDataSharedModule"
  },
  {
    path: "market-data",
    loadChildren:
      "../../projects/MarketData/src/app/app.module#MarketDataSharedModule"
  },
  {
    path: "support",
    loadChildren:
      "../../projects/QuantitativeResearch/src/app/app.module#QuantitativeResearchSharedModule"
  },
  {
    path: "apps",
    loadChildren: "../../projects/apps/src/app/app.module#AppsSharedModule"
  },
  {
    path: "data",
    loadChildren: "../../projects/Data/src/app/app.module#DataSharedModule"
  },
  {
    path: "ref-data",
    loadChildren:
      "../../projects/ReferentialData/src/app/app.module#ReferentialDataSharedModule"
  },
  {
    path: "deals",
    loadChildren:
      "../../projects/Deals/src/app/app.module#DealsSharedModule"
  },
  {
    path : "security",
    loadChildren:
      "../../projects/Security/src/app/app.module#SecuritySharedModule"
  }, {
    path : "documentation",
    loadChildren:
      "../../projects/Documentation/src/app/app.module#DocumentationSharedModule"
  },
  {
    path: "ref-data-sidebar",
    loadChildren:
      "../../projects/ReferentialData/src/app/app.module#ReferentialDataSharedModule",
    component: RSidebar,
    outlet: "sidebar"
  },
  {
    path: "pricing-data-sidebar",
    loadChildren:
      "../../projects/PricingData/src/app/app.module#PricingDataSharedModule",
    component: PDSidebar,
    outlet: "sidebar"
  },
  {
    path: "support-sidebar",
    loadChildren:
      "../../projects/QuantitativeResearch/src/app/app.module#QuantitativeResearchSharedModule",
    component: QRSidebar,
    outlet: "sidebar"
  },
  {
    path: "apps-sidebar",
    loadChildren: "../../projects/apps/src/app/app.module#AppsSharedModule",
    component: SidebarComponent,
    outlet: "sidebar"
  },
  {
    path: "market-data-sidebar",
    loadChildren: "../../projects/MarketData/src/app/app.module#MarketDataSharedModule",
    component: MDSidebar,
    outlet: "sidebar"
  },
  {
    path: "deals-sidebar",
    loadChildren: "../../projects/Deals/src/app/app.module#DealsSharedModule",
    component: DealsSidebar,
    outlet: "sidebar"
  },
  {
    path: "security-sidebar",
    loadChildren: "../../projects/Security/src/app/app.module#SecuritySharedModule",
    component: SecuritySidebar,
    outlet: "sidebar"
  },
  {
    path: "documentation-sidebar",
    loadChildren: "../../projects/Documentation/src/app/app.module#DocumentationSharedModule",
    component: DocumentationSidebar,
    outlet: "sidebar"
  },
  {
    path: "home",
    component: HomeComponent
  },
  {
    path: "login",
    component: LoginComponent
  },
  {
    path: "",
    component: HomeComponent
  },
  {
    path: "not-authorized",
    component: NotAuthorizedComponent
  },
  {
    path: "data-sidebar",
    loadChildren: "../../projects/Data/src/app/app.module#DataSharedModule",
    component: DSidebar,
    outlet: "sidebar"
  },
  {
    path: '**',
    component : NotFoundComponent
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes),
    PricingDataSharedModule.forRoot(),
    QuantitativeResearchSharedModule.forRoot(),
    AppsSharedModule.forRoot(),
    DataSharedModule.forRoot(),
    ReferentialDataSharedModule.forRoot(),
    MarketDataSharedModule.forRoot(),
    DealsSharedModule.forRoot(),
    SecuritySharedModule.forRoot(),
    DocumentationSharedModule.forRoot()
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}

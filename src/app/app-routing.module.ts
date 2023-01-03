import { SolutionsSharedModule } from "./../../projects/Solutions/src/app/app.module";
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
import { SidebarComponent as AnalyticsSidebarComponent } from "projects/Analytics/src/app/sidebar/sidebar.component";
import { SidebarComponent as SolutionsSidebarComponent } from "projects/Solutions/src/app/sidebar/sidebar.component";
import { DataSharedModule } from "projects/Data/src/app/app.module";
import { ReferentialDataSharedModule } from "projects/ReferentialData/src/app/app.module";
import { NotAuthorizedComponent } from "./auth/components/not-authorized/not-authorized.component";
import { MarketDataSharedModule } from "projects/MarketData/src/app/app.module";
import { DealsSharedModule } from "projects/Deals/src/app/app.module";
import { SecuritySharedModule } from "projects/Security/src/app/app.module";
import { DocumentationSharedModule } from "projects/Documentation/src/app/app.module";
import { HomeComponent } from "./modules/main/components/home/home.component";
import { LoginComponent } from "./auth/components/login/login.component";
import { AnalyticsSharedModule } from "projects/Analytics/src/app/app.module";
import { AuthGuard } from "./auth/_helpers/auth.guard";
import { ClaimGuard } from "./auth/_helpers/claim.guard";
import { NotFoundComponent } from "./core/errors/pages/not-found/not-found.component";
import { BusinessWorkspaceModule } from "./modules/cdgk/business-workspace/business-workspace.module";
import { PricingDataModule } from "./business-modules/pricing-data/pricing-data.module";
import { ReferentialDataModule } from "./business-modules/referential-data/referential-data.module";

const routes: Routes = [
  {
    path: "pricing-data",
    loadChildren: () =>
      import("./business-modules/pricing-data/pricing-data.module").then(
        (m) => m.PricingDataModule
      ),
  },
  {
    path: "ref-data",
    loadChildren: () =>
      import("./business-modules/referential-data/referential-data.module").then(
        (m) => m.ReferentialDataModule
      ),
  },
  {
    path: "market-data",
    loadChildren: () =>
      import("../../projects/MarketData/src/app/app.module").then(
        (m) => m.MarketDataSharedModule
      ),
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: "marketdata", areas: [] },
  },
  {
    path: "support",
    loadChildren: () =>
      import("../../projects/QuantitativeResearch/src/app/app.module").then(
        (m) => m.QuantitativeResearchSharedModule
      ),
  },
  {
    path: "solutions",
    loadChildren: () =>
      import("../../projects/Solutions/src/app/app.module").then(
        (m) => m.SolutionsSharedModule
      ),
  },
  {
    path: "analytics",
    loadChildren: () =>
      import("../../projects/Analytics/src/app/app.module").then(
        (m) => m.AnalyticsSharedModule
      ),
  },
  {
    path: "data",
    loadChildren: () =>
      import("../../projects/Data/src/app/app.module").then(
        (m) => m.DataSharedModule
      ),
  },
  /* {
    path: "ref-data",
    loadChildren: () =>
      import("../../projects/ReferentialData/src/app/app.module").then(
        (m) => m.ReferentialDataSharedModule
      ),
  }, */
  {
    path: "deals",
    loadChildren: () =>
      import("../../projects/Deals/src/app/app.module").then(
        (m) => m.DealsSharedModule
      ),
  },
  {
    path: "security",
    loadChildren: () =>
      import("../../projects/Security/src/app/app.module").then(
        (m) => m.SecuritySharedModule
      ),
  },
  {
    path: "documentation",
    loadChildren: () =>
      import("../../projects/Documentation/src/app/app.module").then(
        (m) => m.DocumentationSharedModule
      ),
  },
  {
    path: "ref-data-sidebar",
    loadChildren: () =>
      import("./business-modules/referential-data/referential-data.module").then(
        (m) => m.ReferentialDataModule
      ),
    component: RSidebar,
    outlet: "sidebar",
  },
  {
    path: "pricing-data-sidebar",
    loadChildren: () =>
    import("./business-modules/pricing-data/pricing-data.module").then(
      (m) => m.PricingDataModule
    ),
    component: PDSidebar,
    outlet: "sidebar",
  },
  {
    path: "support-sidebar",
    loadChildren: () =>
      import("../../projects/QuantitativeResearch/src/app/app.module").then(
        (m) => m.QuantitativeResearchSharedModule
      ),
    component: QRSidebar,
    outlet: "sidebar",
  },
  {
    path: "analytics-sidebar",
    loadChildren: () =>
      import("../../projects/Analytics/src/app/app.module").then(
        (m) => m.AnalyticsSharedModule
      ),
    component: AnalyticsSidebarComponent,
    outlet: "sidebar",
  },
  {
    path: "solutions-sidebar",
    loadChildren: () =>
      import("../../projects/Solutions/src/app/app.module").then(
        (m) => m.SolutionsSharedModule
      ),
    component: SolutionsSidebarComponent,
    outlet: "sidebar",
  },
  {
    path: "market-data-sidebar",
    loadChildren: () =>
      import("../../projects/MarketData/src/app/app.module").then(
        (m) => m.MarketDataSharedModule
      ),
    component: MDSidebar,
    outlet: "sidebar",
  },
  {
    path: "deals-sidebar",
    loadChildren: () =>
      import("../../projects/Deals/src/app/app.module").then(
        (m) => m.DealsSharedModule
      ),
    component: DealsSidebar,
    outlet: "sidebar",
  },
  {
    path: "security-sidebar",
    loadChildren: () =>
      import("../../projects/Security/src/app/app.module").then(
        (m) => m.SecuritySharedModule
      ),
    component: SecuritySidebar,
    outlet: "sidebar",
  },
  {
    path: "documentation-sidebar",
    loadChildren: () =>
      import("../../projects/Documentation/src/app/app.module").then(
        (m) => m.DocumentationSharedModule
      ),
    component: DocumentationSidebar,
    outlet: "sidebar",
  },
  {
    path: "home",
    component: HomeComponent,
    data: { project: null, areas: [] },
  },
  {
    path: "login",
    component: LoginComponent,
    data: { project: null, areas: [] },
  },
  {
    path: "",
    component: HomeComponent,
    data: { project: null, areas: [] },
  },
  {
    path: "not-authorized",
    component: NotAuthorizedComponent,
    data: { project: null, areas: [] },
  },
  {
    path: "data-sidebar",
    loadChildren: () =>
      import("../../projects/Data/src/app/app.module").then(
        (m) => m.DataSharedModule
      ),
    component: DSidebar,
    outlet: "sidebar",
  },
  {
    path: "business-workspace",
    loadChildren: () =>
      import("./modules/cdgk/business-workspace/business-workspace.module").then(
        (m) => m.BusinessWorkspaceModule.forRoot()
      ),
  },
  {
    path: "**",
    component: NotFoundComponent,
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' }),
    PricingDataModule,
    ReferentialDataModule,
    QuantitativeResearchSharedModule.forRoot(),
    SolutionsSharedModule.forRoot(),
    DataSharedModule.forRoot(),
    MarketDataSharedModule.forRoot(),
    DealsSharedModule.forRoot(),
    SecuritySharedModule.forRoot(),
    DocumentationSharedModule.forRoot(),
    AnalyticsSharedModule.forRoot(),
    //CDGK business components
    BusinessWorkspaceModule
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}

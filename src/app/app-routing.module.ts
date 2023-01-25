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
import { CONSTS } from "src/environments/environment.consts";

const routes: Routes = [
  {
    path: "pricing-data",
    loadChildren: () => PricingDataModule,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PRICING_PROJECT_NAME, areas: [] },
  },
  {
    path: "ref-data",
    loadChildren: () => ReferentialDataModule,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.REFERENTIAL_PROJECT_NAME, areas: [] },
  },
  {
    path: "market-data",
    loadChildren: () => MarketDataSharedModule,
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.MARKET_PROJECT_NAME, areas: [] },
  },
  {
    path: "support",
    loadChildren: () => QuantitativeResearchSharedModule,
  },
  {
    path: "solutions",
    loadChildren: () => SolutionsSharedModule,
  },
  {
    path: "analytics",
    loadChildren: () => AnalyticsSharedModule,
  },
  {
    path: "data",
    loadChildren: () => DataSharedModule,
  },
  {
    path: "deals",
    loadChildren: () => DealsSharedModule,
  },
  {
    path: "security",
    loadChildren: () => SecuritySharedModule,
  },
  {
    path: "documentation",
    loadChildren: () => DocumentationSharedModule,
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
    path: "business-workspace",
    loadChildren: async () => await BusinessWorkspaceModule.forRoot(),
  },
  {
    path: "**",
    component: NotFoundComponent,
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { relativeLinkResolution: "legacy" }),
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
    BusinessWorkspaceModule,
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}

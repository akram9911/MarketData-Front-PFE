import { SolutionsSharedModule } from "./../../projects/Solutions/src/app/app.module";
import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { QuantitativeResearchSharedModule } from "projects/QuantitativeResearch/src/app/app.module";
import { DataSharedModule } from "projects/Data/src/app/app.module";
import { NotAuthorizedComponent } from "./auth/components/not-authorized/not-authorized.component";
import { DealsSharedModule } from "projects/Deals/src/app/app.module";
import { SecuritySharedModule } from "projects/Security/src/app/app.module";
import { DocumentationSharedModule } from "projects/Documentation/src/app/app.module";
import { LoginComponent } from "./auth/components/login/login.component";
import { AnalyticsSharedModule } from "projects/Analytics/src/app/app.module";
import { AuthGuard } from "./auth/_helpers/auth.guard";
import { ClaimGuard } from "./auth/_helpers/claim.guard";
import { NotFoundComponent } from "./core/errors/pages/not-found/not-found.component";
import { PricingDataModule } from "./business-modules/pricing-data/pricing-data.module";
import { ReferentialDataModule } from "./business-modules/referential-data/referential-data.module";
import { CONSTS } from "src/environments/environment.consts";
import { MarketDataModule } from "./business-modules/market-data/market-data.module";
import { BusinessWorkspaceModule } from "./business-modules/business-workspace/business-workspace.module";
import { HomeComponent } from "./business-modules/main/components/home/home.component";

const routes: Routes = [
  {
    path: "pricing-data",
    loadChildren: () => PricingDataModule,
    title:"pricing-data",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.PRICING_PROJECT_NAME, areas: [] },
  },
  {
    path: "referential",
    loadChildren: () => ReferentialDataModule,
    title:"referential",
    canActivate: [AuthGuard, ClaimGuard],
    data: { project: CONSTS.REFERENTIAL_PROJECT_NAME, areas: [] },
  },
  {
    path: "market-data",
    loadChildren: () => MarketDataModule,
    title:"market-data",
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
    loadChildren: () => BusinessWorkspaceModule,
  },
  {
    path: "**",
    component: NotFoundComponent,
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { relativeLinkResolution: "legacy" }),
    QuantitativeResearchSharedModule.forRoot(),
    SolutionsSharedModule.forRoot(),
    AnalyticsSharedModule.forRoot(),
    DataSharedModule.forRoot(),
    DealsSharedModule.forRoot(),
    SecuritySharedModule.forRoot(),
    DocumentationSharedModule.forRoot(),
    ReferentialDataModule,
    MarketDataModule,
    PricingDataModule,
    BusinessWorkspaceModule
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}

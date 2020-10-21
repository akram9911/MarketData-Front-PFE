import { SeedBondsComponent } from './seed/dialogs/seed-bonds/seed-bonds.component';
import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { HomeComponent } from "./home/home.component";
import { BondsComponent } from "./bonds/bonds.component";
import { EntitiesComponent } from "./entities/entities.component";
import { BasicComponent } from "./basic/basic.component";
import { ActionsComponent } from "./actions/actions.component";
import { CorporateActionComponent } from "./corporate-action/corporate-action.component";
import { DefaultValuesComponent } from "./configuration/default-values/default-values.component";
import { HolidaysRuleComponent } from "./configuration/holidays-rule/holidays-rule.component";
import { RequiredFieldsComponent } from "./configuration/required-fields/required-fields.component";
import { AuthGuard } from "src/app/auth/_helpers/auth.guard";
import { HelpComponent } from "./help/help.component";
import { ImportComponent } from "./import/import.component";
import { SeedComponent } from './seed/seed.component';
import { TechnicalDashboardComponent } from './technical-dashboard/technical-dashboard.component';

const routes: Routes = [
  {
    path: "ref-data-sidebar",
    component: SidebarComponent,
  },
  {
    path: "ref-data/home",
    component: HomeComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "ref-data/bonds",
    component: BondsComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "ref-data/actions",
    component: ActionsComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "ref-data/ost",
    component: CorporateActionComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "ref-data/tiers",
    component: EntitiesComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "ref-data/configuration/default-values",
    component: DefaultValuesComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "ref-data/configuration/holidays-rule",
    component: HolidaysRuleComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "ref-data/configuration/required-fields",
    component: RequiredFieldsComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "ref-data/basic/:type",
    component: BasicComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "ref-data/import",
    component: ImportComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "ref-data/seed",
    component: SeedComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "ref-data/tech-dashboard",
    component: TechnicalDashboardComponent,
    canActivate: [AuthGuard],
  },
  {
    path: "ref-data/help",
    component: HelpComponent,
    canActivate: [AuthGuard],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

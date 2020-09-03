import { BrowserModule } from "@angular/platform-browser";
import {
  NgModule,
  ModuleWithProviders,
  CUSTOM_ELEMENTS_SCHEMA
} from "@angular/core";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { CoreModule } from "src/app/core/core.module";
import { AngularMaterialModule } from "src/app/modules/angular-material/angular-material.module";
import { MatTableExporterModule } from "mat-table-exporter";
import { NgxChartsModule } from "@swimlane/ngx-charts";
import { HomeComponent } from "./home/home.component";
import { SidebarComponent } from "./sidebar/sidebar.component";

import { BondsComponent } from "./bonds/bonds.component";
import { DetailsComponent as BondDetailsComponent } from "./bonds/dialogs/details/details.component";
import { AuditComponent as BondAuditComponent } from "./bonds/dialogs/audit/audit.component";
import { AddComponent as BondAddComponent } from "./bonds/dialogs/add/add.component";
import { DeleteComponent as BondDeleteComponent } from "./bonds/dialogs/delete/delete.component";
import { EditComponent as BondEditComponent } from "./bonds/dialogs/edit/edit.component";

import { EntitiesComponent } from "./entities/entities.component";
import { ReactiveFormsModule, FormsModule } from "@angular/forms";
import { BasicComponent } from "./basic/basic.component";
import { DetailsComponent as BasicDetailsComponent } from "./basic/dialogs/details/details.component";
import { AddComponent as BasicAddComponent } from "./basic/dialogs/add/add.component";
import { EditComponent as BasicEditComponent } from "./basic/dialogs/edit/edit.component";
import { DeleteComponent as BasicDeleteComponent } from "./basic/dialogs/delete/delete.component";
import { AuditComponent as BasicAuditComponent } from "./basic/dialogs/audit/audit.component";
import { ActionsComponent } from "./actions/actions.component";
//Corporate Actions - OST
import { CorporateActionComponent } from "./corporate-action/corporate-action.component";
import { DetailsComponent as CorporateActionDetailsComponent } from "./corporate-action/dialogs/details/details.component";
import { AddComponent as CorporateActionAddComponent } from "./corporate-action/dialogs/add/add.component";
import { DeleteComponent as CorporateActionDeleteComponent } from "./corporate-action/dialogs/delete/delete.component";
import { EditComponent as CorporateActionEditComponent } from "./corporate-action/dialogs/edit/edit.component";
import { AuditComponent as CorporateActionAuditComponent } from "./corporate-action/dialogs/audit/audit.component";
import { DefaultValuesComponent } from "./configuration/default-values/default-values.component";
import { HolidaysRuleComponent } from "./configuration/holidays-rule/holidays-rule.component";
import { RequiredFieldsComponent } from "./configuration/required-fields/required-fields.component";

import { AddComponent as EntitiesAddComponent } from "./entities/dialogs/add/add.component";
import { EditComponent as EntitiesEditComponent } from "./entities/dialogs/edit/edit.component";
import { DeleteComponent as EntitiesDeleteComponent } from "./entities/dialogs/delete/delete.component";
import { AuditComponent as EntitiesAuditComponent } from "./entities/dialogs/audit/audit.component";
import { DetailsComponent as EntitiesDetailsComponent } from "./entities/dialogs/details/details.component";

import { AddComponent as ActionsAddComponent } from "./actions/dialogs/add/add.component";
import { EditComponent as ActionsEditComponent } from "./actions/dialogs/edit/edit.component";
import { AuditComponent as ActionsAuditComponent } from "./actions/dialogs/audit/audit.component";
import { DetailsComponent as ActionsDetailsComponent } from "./actions/dialogs/details/details.component";
import { DeleteComponent as ActionsDeleteComponent } from "./actions/dialogs/delete/delete.component";

import { DetailsComponent as HolidayRuleDetailsComponent } from "./configuration/holidays-rule/dialogs/details/details.component";
import { AddComponent as HolidayRuleAddComponent } from "./configuration/holidays-rule/dialogs/add/add.component";
import { EditComponent as HolidayRuleEditComponent } from "./configuration/holidays-rule/dialogs/edit/edit.component";
import { DeleteComponent as HolidayRuleDeleteComponent } from "./configuration/holidays-rule/dialogs/delete/delete.component";
import { AuditComponent as HolidayRuleAuditComponent } from "./configuration/holidays-rule/dialogs/audit/audit.component";

import { AddComponent as RequiredFieldsAddComponent } from "./configuration/required-fields/dialogs/add/add.component";
import { EditComponent as RequiredFieldsEditComponent } from "./configuration/required-fields/dialogs/edit/edit.component";
import { AuditComponent as RequiredFieldsAuditComponent } from "./configuration/required-fields/dialogs/audit/audit.component";
import { DeleteComponent as RequiredFieldsDeleteComponent } from "./configuration/required-fields/dialogs/delete/delete.component";

import { AddComponent as DefaultValueAddComponent } from "./configuration/default-values/dialogs/add/add.component";
import { EditComponent as DefaultValueEditComponent } from "./configuration/default-values/dialogs/edit/edit.component";
import { DeleteComponent as DefaultValueDeleteComponent } from "./configuration/default-values/dialogs/delete/delete.component";
import { AuditComponent as DefaultValueAuditComponent } from "./configuration/default-values/dialogs/audit/audit.component";
import { HelpComponent } from './help/help.component';
import { ImportComponent } from './import/import.component';
import { SeedComponent } from './seed/seed.component';
import { SeedBondsComponent } from './seed/dialogs/seed-bonds/seed-bonds.component';
import { MAT_DATE_LOCALE } from '@angular/material';
import { SeedEquityComponent } from './seed/dialogs/seed-equity/seed-equity.component';
import { SeedCorpActionComponent } from './seed/dialogs/seed-corp-action/seed-corp-action.component';
import { TechnicalDashboardComponent } from './technical-dashboard/technical-dashboard.component';
import { DetailsComponent } from './technical-dashboard/dialogs/details/details.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    SidebarComponent,
    BondsComponent,
    BondDetailsComponent,
    BondAuditComponent,
    BondAddComponent,
    BondDeleteComponent,
    BondEditComponent,
    EntitiesComponent,
    BasicComponent,
    BasicDetailsComponent,
    BasicAddComponent,
    BasicEditComponent,
    BasicDeleteComponent,
    BasicAuditComponent,
    ActionsComponent,
    CorporateActionComponent,
    CorporateActionDetailsComponent,
    CorporateActionAddComponent,
    CorporateActionDeleteComponent,
    CorporateActionEditComponent,
    CorporateActionAuditComponent,
    DefaultValuesComponent,
    HolidaysRuleComponent,
    RequiredFieldsComponent,
    EntitiesAddComponent,
    EntitiesEditComponent,
    EntitiesDeleteComponent,
    EntitiesAuditComponent,
    EntitiesDetailsComponent,
    ActionsAddComponent,
    ActionsEditComponent,
    ActionsAuditComponent,
    ActionsDetailsComponent,
    ActionsDeleteComponent,
    HolidayRuleDetailsComponent,
    HolidayRuleAddComponent,
    HolidayRuleEditComponent,
    HolidayRuleDeleteComponent,
    HolidayRuleAuditComponent,
    RequiredFieldsAddComponent,
    RequiredFieldsEditComponent,
    RequiredFieldsAuditComponent,
    RequiredFieldsDeleteComponent,
    DefaultValueAddComponent,
    DefaultValueEditComponent,
    DefaultValueDeleteComponent,
    DefaultValueAuditComponent,
    HelpComponent,
    ImportComponent,
    SeedComponent,
    SeedBondsComponent,
    SeedEquityComponent,
    SeedCorpActionComponent,
    TechnicalDashboardComponent,
    DetailsComponent
  ],
  imports: [BrowserModule, AppRoutingModule, CoreModule],
  bootstrap: [AppComponent],
  entryComponents: [
    BondDetailsComponent,
    BondAuditComponent,
    BondAddComponent,
    BondDeleteComponent,
    BondEditComponent,
    BasicDetailsComponent,
    BasicAddComponent,
    BasicEditComponent,
    BasicDeleteComponent,
    BasicAuditComponent,
    CorporateActionDetailsComponent,
    CorporateActionAddComponent,
    CorporateActionDeleteComponent,
    CorporateActionEditComponent,
    CorporateActionAuditComponent,
    EntitiesAddComponent,
    EntitiesEditComponent,
    EntitiesDeleteComponent,
    EntitiesAuditComponent,
    EntitiesDetailsComponent,
    ActionsAddComponent,
    ActionsEditComponent,
    ActionsAuditComponent,
    ActionsDetailsComponent,
    ActionsDeleteComponent,
    HolidayRuleDetailsComponent,
    HolidayRuleAddComponent,
    HolidayRuleEditComponent,
    HolidayRuleDeleteComponent,
    HolidayRuleAuditComponent,
    RequiredFieldsAddComponent,
    RequiredFieldsEditComponent,
    RequiredFieldsAuditComponent,
    RequiredFieldsDeleteComponent,
    DefaultValueAddComponent,
    DefaultValueEditComponent,
    DefaultValueDeleteComponent,
    DefaultValueAuditComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers : [
    //{provide: MAT_DATE_LOCALE, useValue: 'fr-FR'},
  ]
})
export class AppModule {}

@NgModule({})
export class ReferentialDataSharedModule {
  static forRoot(): ModuleWithProviders<AppModule> {
    return {
      ngModule: AppModule,
      providers: []
    };
  }
}

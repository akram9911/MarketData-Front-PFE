import { BrowserModule } from "@angular/platform-browser";
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { ReferentialDataRoutingModule } from "./referential-data-routing.module";
import { CoreModule } from "src/app/core/core.module";
import { HomeComponent } from "./components/home/home.component";
import { SidebarComponent } from "./components/sidebar/sidebar.component";
import { BondsComponent } from "./components/bonds/bonds.component";
import { DetailsComponent as BondDetailsComponent } from "./components/bonds/dialogs/details/details.component";
import { AuditComponent as BondAuditComponent } from "./components/bonds/dialogs/audit/audit.component";
import { AddComponent as BondAddComponent } from "./components/bonds/dialogs/add/add.component";
import { DeleteComponent as BondDeleteComponent } from "./components/bonds/dialogs/delete/delete.component";
import { EditComponent as BondEditComponent } from "./components/bonds/dialogs/edit/edit.component";

import { EntitiesComponent } from "./components/entities/entities.component";
import { BasicComponent } from "./components/basic/basic.component";
import { DetailsComponent as BasicDetailsComponent } from "./components/basic/dialogs/details/details.component";
import { AddComponent as BasicAddComponent } from "./components/basic/dialogs/add/add.component";
import { EditComponent as BasicEditComponent } from "./components/basic/dialogs/edit/edit.component";
import { DeleteComponent as BasicDeleteComponent } from "./components/basic/dialogs/delete/delete.component";
import { AuditComponent as BasicAuditComponent } from "./components/basic/dialogs/audit/audit.component";
import { ActionsComponent } from "./components/actions/actions.component";
// Corporate Actions - OST
import { CorporateActionComponent } from "./components/corporate-action/corporate-action.component";
import { DetailsComponent as CorporateActionDetailsComponent } from "./components/corporate-action/dialogs/details/details.component";
import { AddComponent as CorporateActionAddComponent } from "./components/corporate-action/dialogs/add/add.component";
import { DeleteComponent as CorporateActionDeleteComponent } from "./components/corporate-action/dialogs/delete/delete.component";
import { EditComponent as CorporateActionEditComponent } from "./components/corporate-action/dialogs/edit/edit.component";
import { AuditComponent as CorporateActionAuditComponent } from "./components/corporate-action/dialogs/audit/audit.component";
import { DefaultValuesComponent } from "./components/configuration/default-values/default-values.component";
import { HolidaysRuleComponent } from "./components/configuration/holidays-rule/holidays-rule.component";
import { RequiredFieldsComponent } from "./components/configuration/required-fields/required-fields.component";

import { AddComponent as EntitiesAddComponent } from "./components/entities/dialogs/add/add.component";
import { EditComponent as EntitiesEditComponent } from "./components/entities/dialogs/edit/edit.component";
import { DeleteComponent as EntitiesDeleteComponent } from "./components/entities/dialogs/delete/delete.component";
import { AuditComponent as EntitiesAuditComponent } from "./components/entities/dialogs/audit/audit.component";
import { DetailsComponent as EntitiesDetailsComponent } from "./components/entities/dialogs/details/details.component";

import { AddComponent as ActionsAddComponent } from "./components/actions/dialogs/add/add.component";
import { EditComponent as ActionsEditComponent } from "./components/actions/dialogs/edit/edit.component";
import { AuditComponent as ActionsAuditComponent } from "./components/actions/dialogs/audit/audit.component";
import { DetailsComponent as ActionsDetailsComponent } from "./components/actions/dialogs/details/details.component";
import { DeleteComponent as ActionsDeleteComponent } from "./components/actions/dialogs/delete/delete.component";

import { DetailsComponent as HolidayRuleDetailsComponent } from "./components/configuration/holidays-rule/dialogs/details/details.component";
import { AddComponent as HolidayRuleAddComponent } from "./components/configuration/holidays-rule/dialogs/add/add.component";
import { EditComponent as HolidayRuleEditComponent } from "./components/configuration/holidays-rule/dialogs/edit/edit.component";
import { DeleteComponent as HolidayRuleDeleteComponent } from "./components/configuration/holidays-rule/dialogs/delete/delete.component";
import { AuditComponent as HolidayRuleAuditComponent } from "./components/configuration/holidays-rule/dialogs/audit/audit.component";

import { AddComponent as RequiredFieldsAddComponent } from "./components/configuration/required-fields/dialogs/add/add.component";
import { EditComponent as RequiredFieldsEditComponent } from "./components/configuration/required-fields/dialogs/edit/edit.component";
import { AuditComponent as RequiredFieldsAuditComponent } from "./components/configuration/required-fields/dialogs/audit/audit.component";
import { DeleteComponent as RequiredFieldsDeleteComponent } from "./components/configuration/required-fields/dialogs/delete/delete.component";

import { AddComponent as DefaultValueAddComponent } from "./components/configuration/default-values/dialogs/add/add.component";
import { EditComponent as DefaultValueEditComponent } from "./components/configuration/default-values/dialogs/edit/edit.component";
import { DeleteComponent as DefaultValueDeleteComponent } from "./components/configuration/default-values/dialogs/delete/delete.component";
import { AuditComponent as DefaultValueAuditComponent } from "./components/configuration/default-values/dialogs/audit/audit.component";
import { HelpComponent } from "./components/help/help.component";
import { ImportComponent } from "./components/import/import.component";
import { SeedComponent } from "./components/seed/seed.component";
import { SeedBondsComponent } from "./components/seed/dialogs/seed-bonds/seed-bonds.component";
import { SeedEquityComponent } from "./components/seed/dialogs/seed-equity/seed-equity.component";
import { SeedCorpActionComponent } from "./components/seed/dialogs/seed-corp-action/seed-corp-action.component";
import { TechnicalDashboardComponent } from "./components/technical-dashboard/technical-dashboard.component";
import { DetailsComponent } from "./components/technical-dashboard/dialogs/details/details.component";
import { BasicModelChipComponent } from './components/shared/basic-model-chip/basic-model-chip.component';

@NgModule({
  declarations: [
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
    DetailsComponent,
    BasicModelChipComponent,
  ],
  imports: [BrowserModule, ReferentialDataRoutingModule, CoreModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    // {provide: MAT_DATE_LOCALE, useValue: 'fr-FR'},
  ],
})
export class ReferentialDataModule {}

import { BrowserModule } from "@angular/platform-browser";
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { FormsModule } from '@angular/forms';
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
import { EquityService } from "./components/actions/services/equity.service";
import { BasicServiceFactory } from "./components/basic/services/basic-factory";
import { CashflowService } from "./components/bonds/services/cashflow.service";
import { BondConvertibilityOptionService } from "./components/bonds/services/bond-convertibility-option.service";
import { BondOptionService } from "./components/bonds/services/bond-option.service";
import { BondService } from "./components/bonds/services/bond.service";
import { DefaultValueAuditService } from "./components/configuration/default-values/services/audit/default-value-audit.service";
import { DefaultValuesService } from "./components/configuration/default-values/services/default-values.service";
import { BasicAuditServiceFactory } from "./components/basic/services/audit/basic_audit-factory";
import { EquityAuditService } from "./components/actions/services/audit/equity-audit.service";
import { HolidayRuleAuditService } from "./components/configuration/holidays-rule/services/audit/holiday-rule-audit.service";
import { HolidayService } from "./components/configuration/holidays-rule/services/holiday.service";
import { RequiredFieldsAuditService } from "./components/configuration/required-fields/services/audit/required-fields-audit.service";
import { RequiredFieldsService } from "./components/configuration/required-fields/services/required-fields.service";
import { CorporateActionAuditService } from "./components/corporate-action/services/audit/corporate-action-audit.service";
import { CorporateActionService } from "./components/corporate-action/services/corporate-action.service";
import { IssuerService, GuarantorService, CentralizingAgentService, EconomicAgentService } from "./components/entities/services/entity.service";
import { IssuerAuditService, GuarantorAuditService, CentralizingAgentAuditService } from "./components/entities/services/audit/entities-audit.service";
import { DataService } from "./components/import/services/import-factory.service";
import { SeedService } from "./components/seed/services/seed.service";
import { OpcvmComponent } from './components/opcvm/opcvm.component';
import { AddComponent as OpcvmAddComponent } from "./components/opcvm/dialogs/add/add.component";
import { EditComponent as OpcvmEditComponent } from "./components/opcvm/dialogs/edit/edit.component";
import { DetailsComponent as OpcvmDetailsComponent } from "./components/opcvm/dialogs/details/details.component";
import { DeleteComponent as OpcvmdDeleteComponent } from "./components/opcvm/dialogs/delete/delete.component";
import { IndicesComponent } from './components/indices/indices.component';
import { DetailsComponent as IndiceDetailsComponent } from "./components/indices/dialogs/details/details.component";
import { AddComponent as IndiceAddComponent } from './components/indices/dialogs/add/add.component';
import { DeleteComponent as IndiceDeleteComponent} from './components/indices/dialogs/delete/delete.component';
import { EditComponent  as IndiceEditComponent} from './components/indices/dialogs/edit/edit.component';
import { TenorComponent } from "./components/Tenors/tenor.component";
import { AddComponent as TenorAddComponent } from "./components/Tenors/dialogs/add/add.component";
import { EditComponent as TenorEditComponent } from "./components/Tenors/dialogs/edit/edit.component";
import { DeleteComponent as TenorDeleteComponent } from "./components/Tenors/dialogs/delete/delete.component";
import { DetailsComponent as TenorDetailsComponent } from "./components/Tenors/dialogs/details/details.component";
import {MAT_MOMENT_DATE_FORMATS, MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material/core';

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
    OpcvmComponent,
    OpcvmAddComponent,OpcvmEditComponent, OpcvmDetailsComponent,OpcvmdDeleteComponent,
    IndicesComponent,
    IndiceAddComponent,IndiceDetailsComponent, IndiceDeleteComponent, IndiceEditComponent,
    TenorComponent, TenorAddComponent, TenorEditComponent, TenorDeleteComponent, TenorDetailsComponent
  ],
  imports: [BrowserModule, ReferentialDataRoutingModule,CoreModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    {provide: MAT_DATE_LOCALE, useValue: 'fr-FR'},
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: MAT_MOMENT_DATE_FORMATS},
    EquityService,
    EquityAuditService,

    BasicServiceFactory,
    BasicAuditServiceFactory, 

    BondService,
    BondOptionService,
    BondConvertibilityOptionService,
    CashflowService,

    DefaultValuesService,
    DefaultValueAuditService,

    HolidayService,
    HolidayRuleAuditService,

    RequiredFieldsService,
    RequiredFieldsAuditService,

    CorporateActionService,
    CorporateActionAuditService,

    IssuerService,
    IssuerAuditService,
    GuarantorService,
    GuarantorAuditService,
    CentralizingAgentService,
    CentralizingAgentAuditService,
    EconomicAgentService,

    DataService,
    SeedService,
  ],
})
export class ReferentialDataModule {
  constructor(private adapter: DateAdapter<any>) {
    this.adapter.setLocale('fr');
  }
}

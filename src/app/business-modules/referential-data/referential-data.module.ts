import { BrowserModule } from "@angular/platform-browser";
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { FormsModule } from '@angular/forms';
import { ReferentialDataRoutingModule } from "./referential-data-routing.module";
import { CoreModule } from "src/app/core/core.module";
import { HomeComponent } from "./home/components/home.component";
import { SidebarComponent } from "./sidebar/components/sidebar.component";
import { BondsComponent } from "./bonds/components/bonds.component";
import { DetailsComponent as BondDetailsComponent } from "./bonds/components/dialogs/details/details.component";
import { AuditComponent as BondAuditComponent } from "./bonds/components/dialogs/audit/audit.component";
import { AddComponent as BondAddComponent } from "./bonds/components/dialogs/add/add.component";
import { DeleteComponent as BondDeleteComponent } from "./bonds/components/dialogs/delete/delete.component";
import { EditComponent as BondEditComponent } from "./bonds/components/dialogs/edit/edit.component";

import { EntitiesComponent } from "./entities/components/entities.component";
import { BasicComponent } from "./basic/components/basic.component";
import { DetailsComponent as BasicDetailsComponent } from "./basic/components/dialogs/details/details.component";
import { AddComponent as BasicAddComponent } from "./basic/components/dialogs/add/add.component";
import { EditComponent as BasicEditComponent } from "./basic/components/dialogs/edit/edit.component";
import { DeleteComponent as BasicDeleteComponent } from "./basic/components/dialogs/delete/delete.component";
import { AuditComponent as BasicAuditComponent } from "./basic/components/dialogs/audit/audit.component";
import { ActionsComponent } from "./actions/components/actions.component";
// Corporate Actions - OST
import { CorporateActionComponent } from "./corporate-action/components/corporate-action.component";
import { DetailsComponent as CorporateActionDetailsComponent } from "./corporate-action/components/dialogs/details/details.component";
import { AddComponent as CorporateActionAddComponent } from "./corporate-action/components/dialogs/add/add.component";
import { DeleteComponent as CorporateActionDeleteComponent } from "./corporate-action/components/dialogs/delete/delete.component";
import { EditComponent as CorporateActionEditComponent } from "./corporate-action/components/dialogs/edit/edit.component";
import { AuditComponent as CorporateActionAuditComponent } from "./corporate-action/components/dialogs/audit/audit.component";
import { DefaultValuesComponent } from "./configuration/default-values/components/default-values.component";
import { HolidaysRuleComponent } from "./configuration/holidays-rule/components/holidays-rule.component";
import { RequiredFieldsComponent } from "./configuration/required-fields/components/required-fields.component";

import { AddComponent as EntitiesAddComponent } from "./entities/components/dialogs/add/add.component";
import { EditComponent as EntitiesEditComponent } from "./entities/components/dialogs/edit/edit.component";
import { DeleteComponent as EntitiesDeleteComponent } from "./entities/components/dialogs/delete/delete.component";
import { AuditComponent as EntitiesAuditComponent } from "./entities/components/dialogs/audit/audit.component";
import { DetailsComponent as EntitiesDetailsComponent } from "./entities/components/dialogs/details/details.component";

import { AddComponent as ActionsAddComponent } from "./actions/components/dialogs/add/add.component";
import { EditComponent as ActionsEditComponent } from "./actions/components/dialogs/edit/edit.component";
import { AuditComponent as ActionsAuditComponent } from "./actions/components/dialogs/audit/audit.component";
import { DetailsComponent as ActionsDetailsComponent } from "./actions/components/dialogs/details/details.component";
import { DeleteComponent as ActionsDeleteComponent } from "./actions/components/dialogs/delete/delete.component";

import { DetailsComponent as HolidayRuleDetailsComponent } from "./configuration/holidays-rule/components/dialogs/details/details.component";
import { AddComponent as HolidayRuleAddComponent } from "./configuration/holidays-rule/components/dialogs/add/add.component";
import { EditComponent as HolidayRuleEditComponent } from "./configuration/holidays-rule/components/dialogs/edit/edit.component";
import { DeleteComponent as HolidayRuleDeleteComponent } from "./configuration/holidays-rule/components/dialogs/delete/delete.component";
import { AuditComponent as HolidayRuleAuditComponent } from "./configuration/holidays-rule/components/dialogs/audit/audit.component";

import { AddComponent as RequiredFieldsAddComponent } from "./configuration/required-fields/components/dialogs/add/add.component";
import { EditComponent as RequiredFieldsEditComponent } from "./configuration/required-fields/components/dialogs/edit/edit.component";
import { AuditComponent as RequiredFieldsAuditComponent } from "./configuration/required-fields/components/dialogs/audit/audit.component";
import { DeleteComponent as RequiredFieldsDeleteComponent } from "./configuration/required-fields/components/dialogs/delete/delete.component";

import { AddComponent as NotificationRecipientAddComponent } from "./configuration/notification-recipients/components/dialogs/add/add.component";
import { EditComponent as NotificationRecipientEditComponent } from "./configuration/notification-recipients/components/dialogs/edit/edit.component";
import { AuditComponent as NotificationRecipientAuditComponent } from "./configuration/notification-recipients/components/dialogs/audit/audit.component";
import { DeleteComponent as NotificationRecipientDeleteComponent } from "./configuration/notification-recipients/components/dialogs/delete/delete.component";

import { AddComponent as DefaultValueAddComponent } from "./configuration/default-values/components/dialogs/add/add.component";
import { EditComponent as DefaultValueEditComponent } from "./configuration/default-values/components/dialogs/edit/edit.component";
import { DeleteComponent as DefaultValueDeleteComponent } from "./configuration/default-values/components/dialogs/delete/delete.component";
import { AuditComponent as DefaultValueAuditComponent } from "./configuration/default-values/components/dialogs/audit/audit.component";
import { HelpComponent } from "./help/components/help.component";
import { ImportComponent } from "./import/components/import.component";
import { SeedComponent } from "./seed/components/seed.component";
import { SeedBondsComponent } from "./seed/components/dialogs/seed-bonds/seed-bonds.component";
import { SeedEquityComponent } from "./seed/components/dialogs/seed-equity/seed-equity.component";
import { SeedCorpActionComponent } from "./seed/components/dialogs/seed-corp-action/seed-corp-action.component";
import { TechnicalDashboardComponent } from "./technical-dashboard/components/technical-dashboard.component";
import { DetailsComponent } from "./technical-dashboard/components/dialogs/details/details.component";
import { BasicModelChipComponent } from './shared/components/basic-model-chip/basic-model-chip.component';
import { EquityService } from "./actions/services/equity.service";
import { BasicServiceFactory } from "./basic/services/basic-factory";
import { CashflowService } from "./bonds/services/cashflow.service";
import { BondConvertibilityOptionService } from "./bonds/services/bond-convertibility-option.service";
import { BondOptionService } from "./bonds/services/bond-option.service";
import { BondService } from "./bonds/services/bond.service";
import { DefaultValueAuditService } from "./configuration/default-values/services/audit/default-value-audit.service";
import { DefaultValuesService } from "./configuration/default-values/services/default-values.service";
import { BasicAuditServiceFactory } from "./basic/services/audit/basic_audit-factory";
import { EquityAuditService } from "./actions/services/audit/equity-audit.service";
import { HolidayRuleAuditService } from "./configuration/holidays-rule/services/audit/holiday-rule-audit.service";
import { HolidayService } from "./configuration/holidays-rule/services/holiday.service";
import { RequiredFieldsAuditService } from "./configuration/required-fields/services/audit/required-fields-audit.service";
import { RequiredFieldsService } from "./configuration/required-fields/services/required-fields.service";
import { CorporateActionAuditService } from "./corporate-action/services/audit/corporate-action-audit.service";
import { CorporateActionService } from "./corporate-action/services/corporate-action.service";
import { IssuerService, GuarantorService, CentralizingAgentService, EconomicAgentService } from "./entities/services/entity.service";
import { IssuerAuditService, GuarantorAuditService, CentralizingAgentAuditService } from "./entities/services/audit/entities-audit.service";
import { DataService } from "./import/services/import-factory.service";
import { SeedService } from "./seed/services/seed.service";
import { OpcvmComponent } from './opcvm/components/opcvm.component';
import { AddComponent as OpcvmAddComponent } from "./opcvm/components/dialogs/add/add.component";
import { EditComponent as OpcvmEditComponent } from "./opcvm/components/dialogs/edit/edit.component";
import { DetailsComponent as OpcvmDetailsComponent } from "./opcvm/components/dialogs/details/details.component";
import { DeleteComponent as OpcvmdDeleteComponent } from "./opcvm/components/dialogs/delete/delete.component";
import { IndicesComponent } from './indices/components/indices.component';
import { DetailsComponent as IndiceDetailsComponent } from "./indices/components/dialogs/details/details.component";
import { AddComponent as IndiceAddComponent } from './indices/components/dialogs/add/add.component';
import { DeleteComponent as IndiceDeleteComponent} from './indices/components/dialogs/delete/delete.component';
import { EditComponent  as IndiceEditComponent} from './indices/components/dialogs/edit/edit.component';
import { TenorComponent } from "./Tenors/components/tenor.component";
import { AddComponent as TenorAddComponent } from "./Tenors/components/dialogs/add/add.component";
import { EditComponent as TenorEditComponent } from "./Tenors/components/dialogs/edit/edit.component";
import { DeleteComponent as TenorDeleteComponent } from "./Tenors/components/dialogs/delete/delete.component";
import { DetailsComponent as TenorDetailsComponent } from "./Tenors/components/dialogs/details/details.component";
import {MAT_MOMENT_DATE_FORMATS, MomentDateAdapter} from '@angular/material-moment-adapter';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material/core';
import { CategorieFiscaleService, ModeReglementService, StatutLegalService } from "./basic/services/basic.service";
import { DividendesComponent } from './dividendes/components/dividendes.component';
import { AddComponent as DividendeAddComponent} from './dividendes/components/dialogs/add/add.component';
import { EditComponent as DividendeEditComponent} from './dividendes/components/dialogs/edit/edit.component';
import { DetailsComponent as DividendeDetailsComponent} from './dividendes/components/dialogs/details/details.component';
import { DividendeDataComponent } from './dividendes/components/dialogs/dividende-data/dividende-data.component';
import { CancelComponent as ActionsCancelComponent } from './actions/components/dialogs/cancel/cancel.component';
import { CancelComponent as BondsCancelComponent} from './bonds/components/dialogs/cancel/cancel.component';
import { CancelComponent as  OpcvmCancelComponent} from './opcvm/components/dialogs/cancel/cancel.component';
import { CancelComponent as DividendeCancelComponent } from './dividendes/components/dialogs/cancel/cancel.component';
import { NotificationRecipientService } from "./configuration/notification-recipients/services/notification-recipient.service";
import { NotificationRecipientAuditService } from "./configuration/notification-recipients/services/audit/notification-recipient-audit.service";
import { NotificationRecipientsComponent } from "./configuration/notification-recipients/components/notification-recipients.component";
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
    NotificationRecipientsComponent,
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
    NotificationRecipientAddComponent,
    NotificationRecipientEditComponent,
    NotificationRecipientAuditComponent,
    NotificationRecipientDeleteComponent,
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
    TenorComponent, TenorAddComponent, TenorEditComponent, TenorDeleteComponent, TenorDetailsComponent, 
    DividendesComponent, DividendeAddComponent, DividendeEditComponent, DividendeDetailsComponent, DividendeDataComponent, ActionsCancelComponent, BondsCancelComponent, OpcvmCancelComponent, DividendeCancelComponent,
  ],
  imports: [BrowserModule, ReferentialDataRoutingModule,CoreModule, FormsModule.withConfig({callSetDisabledState:'whenDisabledForLegacyCode'})],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    {provide: MAT_DATE_LOCALE, useValue: 'fr-FR'},{provide:'endpoint',useValue:""},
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

    NotificationRecipientService,
    NotificationRecipientAuditService,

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

    CategorieFiscaleService,
    ModeReglementService,
    StatutLegalService
  ],
})
export class ReferentialDataModule {
  constructor(private adapter: DateAdapter<any>) {
    this.adapter.setLocale('fr');
  }
}

import { BrowserModule } from "@angular/platform-browser";
import {
  NgModule,
  ModuleWithProviders,
  CUSTOM_ELEMENTS_SCHEMA,
} from "@angular/core";
import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { FundingCurveComponent } from "./funding-curve/funding-curve.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { AngularMaterialModule } from "src/app/modules/angular-material/angular-material.module";
import { ReactiveFormsModule, FormsModule } from "@angular/forms";
import { HomeComponent } from "./home/home.component";
import { FundingCurveUSDService } from "./funding-curve/services/fundingcurve-usd.service";
import { FundingCurveJPYService } from "./funding-curve/services/fundingcurve-jpy.service";
import { FundingCurveAEDService } from "./funding-curve/services/fundingcurve-aed.service";
import { FundingCurveGBPService } from "./funding-curve/services/fundingcurve-gbp.service";
import { FundingCurveMADService } from "./funding-curve/services/fundingcurve-mad.service";
import { FundingCurveEURService } from "./funding-curve/services/fundingcurve-eur.service";
import { HttpClientModule } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import { CUSTOM_DATE_FORMATS } from "src/app/core/common/consts";

import { DetailsComponent as FundingCurveDetailsComponet } from "./funding-curve/dialogs/details/details.component";
import { AuditComponent as FundingCurveAuditComponent } from "./funding-curve/dialogs/audit/audit.component";
import { EditComponent as FundingCurveEditComponent } from "./funding-curve/dialogs/edit/edit.component";
import { DeleteComponent as FundingCurveDeleteComponent } from "./funding-curve/dialogs/delete/delete.component";
import { AddComponent as FundingCurveAddComponent } from "./funding-curve/dialogs/add/add.component";

import { FundingCurveUSDAuditService } from "./funding-curve/services/audit/fundingcurveaudit-usd.service";
import { FundingCurveJPYAuditService } from "./funding-curve/services/audit/fundingcurveaudit-jpy.service";
import { FundingCurveAEDAuditService } from "./funding-curve/services/audit/fundingcurveaudit-aed.service";
import { FundingCurveGBPAuditService } from "./funding-curve/services/audit/fundingcurveaudit-gbp.service";
import { FundingCurveMADAuditService } from "./funding-curve/services/audit/fundingcurveaudit-mad.service";
import { FundingCurveEURAuditService } from "./funding-curve/services/audit/fundingcurveaudit-eur.service";
import { FxForwardComponent } from "./fx-forward/fx-forward.component";
import { AddComponent as FxForwardAddComponent } from "./fx-forward/dialogs/add/add.component";
import { EditComponent as FxForwardEditComponent } from "./fx-forward/dialogs/edit/edit.component";
import { DeleteComponent as FxForwardDeleteComponent } from "./fx-forward/dialogs/delete/delete.component";
import { AuditComponent as FxForwardAuditComponent } from "./fx-forward/dialogs/audit/audit.component";
import { DetailsComponent as FxForwardDetailsComponent } from "./fx-forward/dialogs/details/details.component";
import { CoreModule } from "src/app/core/core.module";

import { BamCurveComponent } from "./bam-curve/bam-curve.component";
import { DetailsComponent as BAMCurveDetailsComponent } from "./bam-curve/dialogs/details/details.component";
import { EditComponent as BAMCurveEditComponent } from "./bam-curve/dialogs/edit/edit.component";
import { AddComponent as BAMCurveAddComponent } from "./bam-curve/dialogs/add/add.component";
import { DeleteComponent as BAMCurveDeleteComponent } from "./bam-curve/dialogs/delete/delete.component";
import { AuditComponent as BAMCurveAuditComponent } from "./bam-curve/dialogs/audit/audit.component";

import { TenorComponent } from "./tenor/tenor.component";
import { AddComponent as TenorAddComponent } from "./tenor/dialogs/add/add.component";
import { DeleteComponent as TenorDeleteComponent } from "./tenor/dialogs/delete/delete.component";
import { EditComponent as TenorEditComponent } from "./tenor/dialogs/edit/edit.component";
import { AuditComponent as TenorAuditComponent } from "./tenor/dialogs/audit/audit.component";
import { DetailsComponent as TenorDetailsComponent } from "./tenor/dialogs/details/details.component";

// Tenor Configuration Component + Dialogs
import { TenorConfigComponent } from "./tenor-config/tenor-config.component";
import { DetailsComponent as TenorConfigDetailsComponent } from "./tenor-config/dialogs/details/details.component";
import { AddComponent as TenorConfigAddComponent } from "./tenor-config/dialogs/add/add.component";
import { EditComponent as TenorConfigEditComponent } from "./tenor-config/dialogs/edit/edit.component";
import { AuditComponent as TenorConfigAuditComponent } from "./tenor-config/dialogs/audit/audit.component";
import { DeleteComponent as TenorConfigDeleteComponent } from "./tenor-config/dialogs/delete/delete.component";
import { HelpComponent } from "./help/help.component";
import { JobMonitorComponent } from "./job-monitor/job-monitor.component";
import { HistoryComponent } from "./job-monitor/dialogs/history/history.component";
import { RescheduleComponent } from "./job-monitor/dialogs/reschedule/reschedule.component";
import { DetailsComponent as JobDetailsComponent } from "./job-monitor/dialogs/details/details.component";
import { MAT_DATE_FORMATS } from "@angular/material/core";
import { NgApexchartsModule } from "ng-apexcharts";
import { ZeroCouponComponent } from "./zero-coupon/zero-coupon.component";
import { DetailsComponent } from "./zero-coupon/dialogs/details/details.component";
import { AddComponent } from "./zero-coupon/dialogs/add/add.component";
import { EditComponent } from "./zero-coupon/dialogs/edit/edit.component";
import { BamCurveExtendedComponent } from "./bam-curve-extended/bam-curve-extended.component";
import { DetailsComponent as BCEDetailsComponent } from "./bam-curve-extended/dialogs/details/details.component";
import { AddComponent as BCEAddComponent } from "./bam-curve-extended/dialogs/add/add.component";
import { EditComponent as BCEEditComponent } from "./bam-curve-extended/dialogs/edit/edit.component";
import { IssuerSpreadComponent } from './issuer-spread/issuer-spread.component';
import { UpdateComponent } from './issuer-spread/dialogs/update/update.component';
import { BondSpreadSettingComponent } from './bond-spread-setting/bond-spread-setting.component';
import { UpdateComponent as BondSpreadSettingUpdateDialog } from './bond-spread-setting/dialogs/update/update.component';
import { DiscountedExchangeRateComponent } from './discounted-exchange-rate/discounted-exchange-rate.component';
import { HistoryGenerationComponent } from './history-generation/history-generation.component';
import { EuroBondZcSettingComponent } from './euro-bond-zc-setting/euro-bond-zc-setting.component';
import { UpdateComponent as EuroBondZcSettingUpdateDialog } from './euro-bond-zc-setting/dialogs/update/update.component';
@NgModule({
  declarations: [
    AppComponent,
    FundingCurveComponent,
    SidebarComponent,
    HomeComponent,
    FundingCurveDetailsComponet,
    FundingCurveAuditComponent,
    FundingCurveEditComponent,
    FundingCurveDeleteComponent,
    FundingCurveAddComponent,
    FxForwardComponent,
    FxForwardAddComponent,
    FxForwardEditComponent,
    FxForwardDeleteComponent,
    FxForwardAuditComponent,
    FxForwardDetailsComponent,
    BamCurveComponent,
    BAMCurveDetailsComponent,
    BAMCurveEditComponent,
    BAMCurveAddComponent,
    BAMCurveDeleteComponent,
    BAMCurveAuditComponent,
    TenorComponent,
    TenorAddComponent,
    TenorDeleteComponent,
    TenorEditComponent,
    TenorAuditComponent,
    TenorDetailsComponent,
    TenorConfigComponent,
    TenorConfigDetailsComponent,
    TenorConfigAddComponent,
    TenorConfigEditComponent,
    TenorConfigAuditComponent,
    TenorConfigDeleteComponent,
    HelpComponent,
    JobMonitorComponent,
    HistoryComponent,
    RescheduleComponent,
    JobDetailsComponent,
    ZeroCouponComponent,
    DetailsComponent,
    AddComponent,
    EditComponent,
    BamCurveExtendedComponent,
    BCEDetailsComponent,
    BCEAddComponent,
    BCEEditComponent,
    IssuerSpreadComponent,
    UpdateComponent,
    BondSpreadSettingComponent,
    BondSpreadSettingUpdateDialog,
    DiscountedExchangeRateComponent,
    HistoryGenerationComponent,
    EuroBondZcSettingComponent,
    EuroBondZcSettingUpdateDialog
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    CoreModule,
    NgApexchartsModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    DatePipe,
    { provide: MAT_DATE_FORMATS, useValue: CUSTOM_DATE_FORMATS },
    FundingCurveUSDService,
    FundingCurveJPYService,
    FundingCurveAEDService,
    FundingCurveGBPService,
    FundingCurveMADService,
    FundingCurveEURService,
    FundingCurveUSDAuditService,
    FundingCurveJPYAuditService,
    FundingCurveAEDAuditService,
    FundingCurveGBPAuditService,
    FundingCurveMADAuditService,
    FundingCurveEURAuditService,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}

@NgModule({})
export class PricingDataSharedModule {
  static forRoot(): ModuleWithProviders<AppModule> {
    return {
      ngModule: AppModule,
      providers: [],
    };
  }
}

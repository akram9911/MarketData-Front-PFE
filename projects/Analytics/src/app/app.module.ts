import { BrowserModule } from "@angular/platform-browser";
import {
  CUSTOM_ELEMENTS_SCHEMA,
  ModuleWithProviders,
  NgModule,
} from "@angular/core";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { BrowserAnimationsModule } from "@angular/platform-browser/animations";
import { CoreModule } from "src/app/core/core.module";
import { BondPricerComponent } from "./pricers/bond/bond-pricer.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { HomeComponent } from "./home/home.component";
import { NgApexchartsModule } from "ng-apexcharts";
import { SwapPricerComponent } from "./pricers/swap/swap-pricer.component";
import { PriceDetailsComponent } from "./pricers/swap/dialogs/swap-price-details/price-details.component";
import { PnlBondComponent } from "./pnl/bond/pnl-bond.component";
import { PnlSwapComponent } from "./pnl/swap/pnl-swap.component";
import { PnlExplainComponent } from "./pnl/swap/dialogs/pnl-explain/pnl-explain.component";
import { PnlEquityComponent } from "./pnl/equity/pnl-equity.component";
import { BondPriceDetailsComponent } from "./pricers/bond/dialogs/bond-price-details/bond-price-details.component";
import { CCSPricerComponent } from "./pricers/ccs/ccs.component";
import { CcsPriceDetailsComponent } from "./pricers/ccs/dialogs/ccs-price-details/ccs-price-details.component";
import { FxForwardPricerComponent } from "./pricers/fx-forward/fx-forward.component";
import { FxForwardPriceDetailsComponent } from "./pricers/fx-forward/dialogs/fx-forward-price-details/fx-forward-price-details.component";
import { PnlFxForwardComponent } from "./pnl/fx-forward/pnl-fx-forward.component";
import { PnlFxSpotComponent } from "./pnl/fx-spot/pnl-fx-spot.component";

import { CashPnlComponent } from "./cash/cash-pnl/cash-pnl.component";
import { FundingRateConfigComponent } from "./cash/funding-rate-config/funding-rate-config.component";
import { AddComponent as FundingRateConfigAdd } from "./cash/funding-rate-config/dialogs/add/add.component";
import { EditComponent as FundingRateConfigEdit } from "./cash/funding-rate-config/dialogs/edit/edit.component";
import { EffectiveFundingRateComponent } from "./cash/effective-funding-rate/effective-funding-rate.component";
import { AddComponent } from "./cash/effective-funding-rate/dialogs/add/add.component";
import { EditComponent } from "./cash/effective-funding-rate/dialogs/edit/edit.component";

import { CashJobsComponent } from "./cash/cash-jobs/cash-jobs.component";
import { DetailsComponent as CashJobDetails } from "./cash/cash-jobs/dialogs/details/details.component";
import { HistoryComponent as CashJobHistory } from "./cash/cash-jobs/dialogs/history/history.component";
import { RescheduleComponent as CashJobReschedule } from "./cash/cash-jobs/dialogs/reschedule/reschedule.component";

import { CurveConfigComponent } from "./curve-config/curve-config.component";
import { InstrumentConfigurationComponent } from "./curve-config/components/instrument-configuration/instrument-configuration.component";
import { UpdateCommonComponent } from "./curve-config/dialogs/update-common/update-common.component";
import { AddInstrumentConfigComponent } from "./curve-config/components/instrument-configuration/dialogs/add-instrument-config/add-instrument-config.component";
import { CurveTypeConfigComponent } from "./curve-config/components/curve-type-config/curve-type-config.component";
import { UpdateCurveTypeConfigComponent } from "./curve-config/components/curve-type-config/dialogs/update-curve-type-config/update-curve-type-config.component";
import { SwapCurveTypeComponent } from "./curve-config/components/swap-curve-type/swap-curve-type.component";
import { UpdateSwapCurveComponent } from "./curve-config/wizards/update-configuration/instrument-dialogs/update-swap-curve/update-swap-curve.component";
import { SwapFixingComponent } from "./curve-config/components/swap-curve-type/dialogs/swap-fixing/swap-fixing.component";
import { BondCurveTypeComponent } from "./curve-config/components/bond-curve-type/bond-curve-type.component";
import { UpdateBondCurveComponent } from "./curve-config/wizards/update-configuration/instrument-dialogs/update-bond-curve/update-bond-curve.component";
import { FxforwardCurveTypeComponent } from "./curve-config/components/fxforward-curve-type/fxforward-curve-type.component";
import { CurveTenorConfigComponent } from "./curve-config/components/curve-tenor-config/curve-tenor-config.component";
import { UpdateCurveTenorConfigComponent } from "./curve-config/components/curve-tenor-config/dialogs/update-curve-tenor-config/update-curve-tenor-config.component";
import { TenorConfigComponent } from "./curve-config/components/common/dialogs/tenor-config/tenor-config.component";
import { UpdateFxforwardCurveTypeComponent } from "./curve-config/wizards/update-configuration/instrument-dialogs/update-fxforward-curve-type/update-fxforward-curve-type.component";
import { DetailsInstrumentComponent } from "./curve-config/components/instrument-configuration/dialogs/details-instrument/details-instrument.component";
import { SpecificConfigComponent } from "./curve-config/components/specific-config/specific-config.component";
import { UpdateSpecificConfigComponent } from "./curve-config/components/specific-config/dialogs/update-specific-config/update-specific-config.component";
import { DealsSelectionComponent } from "./curve-config/components/instrument-configuration/components/deals-selection/deals-selection.component";
import { CommonComponent } from "./curve-config/components/common/common.component";
import { UpdateConfigurationComponent } from "./curve-config/wizards/update-configuration/update-configuration.component";
import { SelectFolderComponent } from "./curve-config/dialogs/select-folder/select-folder.component";
import { InstrumentResultsDetailsComponent } from "./curve-config/dialogs/instrument-results-details/instrument-results-details.component";
import { BondValuationComponent } from "./valuation/bond-valuation/bond-valuation.component";
import { FxForwardValuationComponent } from "./valuation/fxforward-valuation/fxforward-valuation.component";
import { SwapValuationComponent } from "./valuation/swap-valuation/swap-valuation.component";
import { ValuationJobsComponent } from "./valuation/valuation-jobs/valuation-jobs.component";
import { DetailsComponent as ValuationJobDetails } from "./valuation/valuation-jobs/dialogs/details/details.component";
import { HistoryComponent as ValuationJobHistory } from "./valuation/valuation-jobs/dialogs/history/history.component";
import { RescheduleComponent as ValuationJobReschedule } from "./valuation/valuation-jobs/dialogs/reschedule/reschedule.component";
import { PnlReportingComponent } from './pnl-reporting/pnl-reporting.component';
import { JobsComponent } from './curve-config/jobs/jobs.component';
import { DetailsComponent as CurveConfigJobDetails } from "./curve-config/jobs/dialogs/details/details.component";
import { HistoryComponent as CurveConfigJobHistory } from "./curve-config/jobs/dialogs/history/history.component";
import { RescheduleComponent as CurveConfigJobReschedule } from "./curve-config/jobs/dialogs/reschedule/reschedule.component";
import { JobsDetailsComponent } from './pnl-reporting/dialogs/jobs-details/jobs-details.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    BondPricerComponent,
    SidebarComponent,
    SwapPricerComponent,
    PriceDetailsComponent,
    PnlSwapComponent,
    PnlBondComponent,
    PnlExplainComponent,
    PnlEquityComponent,
    BondPriceDetailsComponent,
    CCSPricerComponent,
    CcsPriceDetailsComponent,
    FxForwardPricerComponent,
    FxForwardPriceDetailsComponent,
    PnlFxForwardComponent,
    PnlFxSpotComponent,
    CashPnlComponent,
    FundingRateConfigComponent,
    FundingRateConfigAdd,
    FundingRateConfigEdit,
    EffectiveFundingRateComponent,
    AddComponent,
    EditComponent,

    //Cash Jobs
    CashJobsComponent,
    CashJobDetails,
    CashJobHistory,
    CashJobReschedule,
    CurveConfigComponent,
    InstrumentConfigurationComponent,
    UpdateCommonComponent,
    AddInstrumentConfigComponent,
    CurveTypeConfigComponent,
    UpdateCurveTypeConfigComponent,
    SwapCurveTypeComponent,
    UpdateSwapCurveComponent,
    SwapFixingComponent,
    BondCurveTypeComponent,
    UpdateBondCurveComponent,
    FxforwardCurveTypeComponent,
    CurveTenorConfigComponent,
    UpdateCurveTenorConfigComponent,
    TenorConfigComponent,
    UpdateFxforwardCurveTypeComponent,
    DetailsInstrumentComponent,
    SpecificConfigComponent,
    UpdateSpecificConfigComponent,
    DealsSelectionComponent,
    CommonComponent,
    UpdateConfigurationComponent,
    SelectFolderComponent,
    InstrumentResultsDetailsComponent,
    BondValuationComponent,
    FxForwardValuationComponent,
    SwapValuationComponent,
    ValuationJobsComponent,
    ValuationJobDetails,
    ValuationJobHistory,
    ValuationJobReschedule,
    PnlReportingComponent,
    //CurveConfig Jobs Dialogs and components
    JobsComponent,
    CurveConfigJobDetails,
    CurveConfigJobHistory,
    CurveConfigJobReschedule,
    JobsDetailsComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CoreModule,
    BrowserAnimationsModule,
    CommonModule,
    FormsModule,
    NgApexchartsModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppModule {}

@NgModule({})
export class AnalyticsSharedModule {
  static forRoot(): ModuleWithProviders<AppModule> {
    return {
      ngModule: AppModule,
      providers: [],
    };
  }
}

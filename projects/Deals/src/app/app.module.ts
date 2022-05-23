import { BrowserModule } from "@angular/platform-browser";
import {
  NgModule,
  ModuleWithProviders,
  CUSTOM_ELEMENTS_SCHEMA,
} from "@angular/core";

import { AppRoutingModule } from "./app-routing.module";
import { AppComponent } from "./app.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { HomeComponent } from "./home/home.component";
import { CoreModule } from "src/app/core/core.module";
import { BondsComponent } from "./bonds/bonds.component";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { EquityComponent } from "./equity/equity.component";
import { FxforwardsComponent } from "./fxforwards/fxforwards.component";
import { FxspotsComponent } from "./fxspots/fxspots.component";
import { SwapsComponent } from "./swaps/swaps.component";
import { ReposComponent } from "./repos/repos.component";
import { InterbankComponent } from "./interbank/interbank.component";
import { DetailsComponent as BondDetailsComponent } from "./bonds/dialogs/details/details.component";
import { DetailsComponent as EquityDetailsComponent } from "./equity/dialogs/details/details.component";
import { DetailsComponent as ForwardDetailsComponent } from "./fxforwards/dialogs/details/details.component";
import { DetailsComponent as SpotDetailsComponent } from "./fxspots/dialogs/details/details.component";
import { DetailsComponent as RepoDetailsComponent } from "./repos/dialogs/details/details.component";
import { DetailsComponent as InterDetailsComponent } from "./interbank/dialogs/details/details.component";
import { DetailsComponent as SwapDetailsComponent } from "./swaps/dialogs/details/details.component";
import { JobsComponent } from "./jobs/jobs.component";
import { HistoryComponent } from "./jobs/dialogs/history/history.component";
import { HelpComponent } from "./help/help.component";
import { SeedComponent } from "./seed/seed.component";
import { SeedDealsComponent } from "./seed/dialogs/seed-deals/seed-deals.component";
import { BasicComponent } from "./basic/basic.component";
import { EditComponent as BondDealEditComponent } from './bonds/dialogs/edit/edit.component';
import { EditComponent as EquityDealEditComponent } from './equity/dialogs/edit/edit.component';
import { EditComponent as FxForwardEditComponent } from './fxforwards/dialogs/edit/edit.component';
import { EditComponent as FxSpotEditComponent } from './fxspots/dialogs/edit/edit.component';
import { EditComponent as IamDealEditComponent } from './interbank/dialogs/edit/edit.component';
import { EditComponent as RepoDealEditComponent } from './repos/dialogs/edit/edit.component';
import { EditComponent as SwapDealEditComponent } from './swaps/dialogs/edit/edit.component';
import { CurveConfigurationComponent } from './curve-configuration/curve-configuration.component';
import { ValidateComponent } from './curve-configuration/dialogs/validate/validate.component';
import { DealsHubComponent } from './deals-hub/deals-hub.component';

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    HomeComponent,
    BondsComponent,
    EquityComponent,
    FxforwardsComponent,
    FxspotsComponent,
    SwapsComponent,
    ReposComponent,
    InterbankComponent,
    BondDetailsComponent,
    EquityDetailsComponent,
    ForwardDetailsComponent,
    SpotDetailsComponent,
    RepoDetailsComponent,
    InterDetailsComponent,
    SwapDetailsComponent,
    JobsComponent,
    HistoryComponent,
    HelpComponent,
    SeedComponent,
    SeedDealsComponent,
    BasicComponent,
    BondDealEditComponent,
    EquityDealEditComponent,
    FxForwardEditComponent,
    FxSpotEditComponent,
    IamDealEditComponent,
    RepoDealEditComponent,
    SwapDealEditComponent,
    CurveConfigurationComponent,
    ValidateComponent,
    DealsHubComponent
  ],
  imports: [BrowserModule, AppRoutingModule, CoreModule ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [SidebarStateService],
  bootstrap: [AppComponent],

})
export class AppModule {}

@NgModule({})
export class DealsSharedModule {
  static forRoot(): ModuleWithProviders<AppModule> {
    return {
      ngModule: AppModule,
      providers: [],
    };
  }
}

import {
  CUSTOM_ELEMENTS_SCHEMA,
  ModuleWithProviders,
  NgModule,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { MainComponent } from "./components/main/main.component";
import { BusinessWorkspaceRoutingModule } from "./routing.module";
import { GlobalMarketsComponent } from "./components/global-markets/global-markets.component";
import { CoreModule } from "src/app/core/core.module";
import { GlobalMarketSidebarComponent } from "./components/global-markets/sidebar/global-market-sidebar.component";

@NgModule({
  declarations: [MainComponent, GlobalMarketsComponent, GlobalMarketSidebarComponent],
  imports: [CommonModule, BusinessWorkspaceRoutingModule, CoreModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class BusinessWorkspaceModule {
  static forRoot(): ModuleWithProviders<BusinessWorkspaceModule> {
    return {
      ngModule: BusinessWorkspaceModule,
      providers: [],
    };
  }
}

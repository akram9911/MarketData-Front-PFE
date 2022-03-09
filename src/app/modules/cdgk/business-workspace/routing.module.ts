import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { GlobalMarketsComponent } from "./components/global-markets/global-markets.component";
import { GlobalMarketSidebarComponent } from "./components/global-markets/sidebar/global-market-sidebar.component";
import { MainComponent } from "./components/main/main.component";

const routes: Routes = [
  {
    path: "business-workspace",
    children: [
      { path: "", component: MainComponent },
      {
        path: "gm",
        children: [
          { path: "", component: GlobalMarketsComponent },
          {
            path: "",
            component: GlobalMarketSidebarComponent,
            outlet: "sidebar",
          },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class BusinessWorkspaceRoutingModule {}

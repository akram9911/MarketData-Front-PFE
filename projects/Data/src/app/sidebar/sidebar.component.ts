import { Component, OnInit } from "@angular/core";
import { MenuNode } from "src/app/core/ui/models/tree.model";
import { InternalCurveType } from "projects/MarketData/src/app/common/enums.enum";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { CONSTS } from "src/environments/environment.consts";

@Component({
  selector: "app-sidebar",
  template: `
    <app-cmd-sidebar
      [dataSource]="TREE_DATA"
      title="Data"
      [backButton]="false"
      [fa]="true"
    ></app-cmd-sidebar>
  `,
})
export class SidebarComponent implements OnInit {
  errorMessage;
  constructor(
    private claimVerifier: ClaimVerifier,
    private authService: AuthenticationService
  ) {}
  ngOnInit(): void {
    this.authService.currentUser.subscribe(
      (user) => {
        if (user != null) {
          this.verifyMenus(user.claims);
        }
      },
      (err) => {
        this.errorMessage = "Error Loading Claims !";
      }
    );
  }
  verifyMenus(claims): void {
    this.TREE_DATA.forEach((menu) => {
      menu.active = this.claimVerifier.Verifiy([menu.project], claims);
    });
  }

  TREE_DATA: MenuNode[] = [
    {
      name: "Referential Data",
      route: "ref-data/home",
      sidebar: "ref-data-sidebar",
      icon: "fa-lg fa fa-file-invoice-dollar",
      ext: false,
      children: [],
      active: false,
      project: CONSTS.REFERENTIAL_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Market Data",
      route: "market-data/home",
      sidebar: "market-data-sidebar",
      icon: "fa-lg fa fa-landmark",
      ext: false,
      children: [],
      active: false,
      project: CONSTS.MARKET_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Pricing Data",
      route: "pricing-data/home",
      sidebar: "pricing-data-sidebar",
      icon: "fa-lg fa fa-chart-line",
      ext: false,
      children: [],
      active: false,
      project: CONSTS.PRICING_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Deals",
      route: "deals/home",
      sidebar: "deals-sidebar",
      icon: "fa-lg fa fa-handshake",
      ext: false,
      children: [],
      active: false,
      project: CONSTS.DEALS_PROJECT_NAME,
      areas: null,
    },
  ];
}

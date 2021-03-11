import { Component } from "@angular/core";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";
import { MenuNode, FlatNode } from "src/app/core/ui/models/tree.model";
import { CONSTS } from "src/environments/environment.consts";

@Component({
  selector: "app-sidebar",
  template: `
    <app-cmd-sidebar
      [dataSource]="TREE_DATA"
      title="Pricing Data"
    ></app-cmd-sidebar>
  `
})
export class SidebarComponent {
  constructor(private claimVerifier : ClaimVerifier) {}
  sidebar = "pricing-data-sidebar";
  TREE_DATA: MenuNode[] = [
    {
      name: "Dashboard",
      route: "pricing-data/home",
      icon: "dashboard",
      children: [],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.PRICING_PROJECT_NAME, null),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Funding Curve",
      route: "pricing-data/funding-curve",
      icon: "account_balance",
      children: [],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.PRICING_PROJECT_NAME, null),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "FX Forward",
      route: "pricing-data/fx-forward",
      icon: "attach_money",
      children: [],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.PRICING_PROJECT_NAME, null),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "BAM Curve",
      route: "pricing-data/bam-curve",
      icon: "attach_money",
      children: [],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.PRICING_PROJECT_NAME, null),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Tenor",
      route: "",
      icon: "content_paste",
      children: [
        {
          name: "Tenor",
          route: "pricing-data/tenor",
          icon: "content_paste",
          active: true,
          sidebar: this.sidebar,
          ext: false
        },
        {
          name: "Configuration",
          route: "pricing-data/tenor/config",
          icon: "build",
          active: true,
          sidebar: this.sidebar,
          ext: false
        }
      ],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.PRICING_PROJECT_NAME, ['config']),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Jobs Management",
      route: "pricing-data/jobs",
      icon: "schedule",
      children: [],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.PRICING_PROJECT_NAME, ['config']),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "Labels Configuration",
      route: "pricing-data/label-config",
      icon: "schedule",
      children: [],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.PRICING_PROJECT_NAME, ['config']),
      sidebar: this.sidebar,
      ext: false
    },
    {
      name: "FAQ",
      route: "pricing-data/help",
      icon: "help",
      children: [],
      active: this.claimVerifier.VerifiyWithArea(CONSTS.PRICING_PROJECT_NAME, null),
      sidebar: this.sidebar,
      ext: false
    }
  ];
}

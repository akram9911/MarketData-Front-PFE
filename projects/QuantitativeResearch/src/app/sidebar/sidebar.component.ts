import { Component, OnInit } from "@angular/core";
import { MatTreeFlatDataSource, MatTreeFlattener } from "@angular/material";
import { FlatTreeControl } from "@angular/cdk/tree";
import { MenuNode, FlatNode } from "src/app/core/ui/models/tree.model";
import { CMDSidebarComponent } from "src/app/core/ui/components/cmd-sidebar/cmd-sidebar.component";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { SecurityClaim } from "projects/Security/src/app/security-claims/models/security-claim.model";
import { SecurityClaimData } from "projects/Security/src/app/security-claims/models/security-claim-data.model";
import * as Strings from '../_helpers/helpers';

const ROUTING_PREFIX: string = "support/";

@Component({
  selector: "app-sidebar",
  template: `
    <app-cmd-sidebar [dataSource]="TREE_DATA" title="Support" ></app-cmd-sidebar>
  `
})
export class SidebarComponent {
  sidebar = "support-sidebar";
  TREE_DATA: MenuNode[] = [
    {
      name: "Dashboard",
      route: ROUTING_PREFIX + "home",
      icon: "dashboard",
      children: [],
      active: true,
      ext: false,
      sidebar: this.sidebar
    },
    {
      name: "Support",
      route: ROUTING_PREFIX + "request",
      icon: "description",
      children: [
        {
          name: "Plateform Support",
          route: ROUTING_PREFIX + "request/platform" ,
          icon: "build",
          active: true,
          ext: false,
          sidebar: this.sidebar
        },
        {
          name: "Quantitative research",
          route: ROUTING_PREFIX + "request/quantitative",
          icon: "search",
          active: true,
          ext: false,
          sidebar: this.sidebar
        }
      ],
      active: true,
      ext: false,
      sidebar: this.sidebar
    },
    {
      name: "Configuration",
      route: ROUTING_PREFIX + "Config",
      icon: "build",
      children: [
        {
          name: "Priorities",
          route: ROUTING_PREFIX + "emergency-level",
          icon: "notification_important",
          active: true,
          ext: false,
          sidebar: this.sidebar
        },
        {
          name: "Department",
          route: ROUTING_PREFIX + "type-request",
          icon: "library_books",
          active: true,
          ext: false,
          sidebar: this.sidebar
        },
        {
          name: "Ticket Type",
          route: ROUTING_PREFIX + "TicketType",
          icon: "library_books",
          active: true,
          ext: false,
          sidebar: this.sidebar
        },
        {
          name: "Users",
          route: ROUTING_PREFIX + "users",
          icon: "people",
          active: true,
          ext: false,
          sidebar: this.sidebar
        },
        {
          name: "Categories",
          route: ROUTING_PREFIX + "project",
          icon: "people",
          active: true,
          ext: false,
          sidebar: this.sidebar
        },
        {
          name: "Projects",
          route: ROUTING_PREFIX + "projectsDetails",
          icon: "people",
          active: true,
          ext: false,
          sidebar: this.sidebar
        },
        {
          name: "Roles",
          route: ROUTING_PREFIX + "roles",
          icon: "people",
          active: false,
          ext: false,
          sidebar: this.sidebar
        },
        {
          name: "Status",
          route: ROUTING_PREFIX + "status",
          icon: "people",
          active: true,
          ext: false,
          sidebar: this.sidebar
        },
        {
          name: "Quantitative research types",
          route: ROUTING_PREFIX + "QRType",
          icon: "people",
          active: true,
          ext: false,
          sidebar: this.sidebar
        },
        ,
        {
          name: "Attachments",
          route: ROUTING_PREFIX + "Attachments",
          icon: "people",
          active: true,
          ext: false,
          sidebar: this.sidebar
        },
        {
          name: "FAQs Management",
          route: ROUTING_PREFIX + "faqs",
          icon: "people",
          active: true,
          ext: false,
          sidebar: this.sidebar
        }
      ],
      active: true,
      ext: false,
      sidebar: this.sidebar
    },
    {
      name: "FAQ",
      route: ROUTING_PREFIX + "help",
      icon: "help",
      children: [],
      active: true,
      ext: false,
      sidebar: this.sidebar
    }
  ];

  claims: SecurityClaim[] = [];
  claimsData: SecurityClaimData = null;

  constructor(private _authService: AuthenticationService) {
    if (this._authService.currentUserValue) {
      this.claims = this._authService.currentUserValue.claims;
    }
    if (this.claims !== []
      && this.claims.find(x => x.Datas.find(y => y.Key === Strings.Role))) {
      this.claimsData = this.claims.find(x => x.Datas.find(y => y.Key === Strings.Role)).Datas.find(res => res.Key === Strings.Role);
    }
    if (this.claimsData.Value !== "Admin") {
      this.TREE_DATA.find(x => x.name === "Configuration").active = false;
    }
  }
}

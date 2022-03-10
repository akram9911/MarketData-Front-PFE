import { Component, OnInit } from "@angular/core";
import { MenuNode } from "src/app/core/ui/models/tree.model";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { SecurityClaim } from "projects/Security/src/app/security-claims/models/security-claim.model";
import { SecurityClaimData } from "projects/Security/src/app/security-claims/models/security-claim-data.model";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";
import { CONSTS } from "src/environments/environment.consts";

const ROUTING_PREFIX = "support/";

@Component({
  selector: "app-sidebar",
  template: `
    <app-psw-sidebar [dataSource]="TREE_DATA" title="Support"></app-psw-sidebar>
  `,
})
export class SidebarComponent implements OnInit {
  sidebar = "support-sidebar";
  TREE_DATA: MenuNode[] = [
    {
      name: "Dashboard",
      route: ROUTING_PREFIX + "home",
      icon: "dashboard",
      children: [],
      active: true,
      ext: false,
      sidebar: this.sidebar,
      project: CONSTS.QR_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Support",
      route: ROUTING_PREFIX + "request",
      icon: "description",
      children: [
        {
          name: "Plateform Support",
          route: ROUTING_PREFIX + "request/platform",
          icon: "build",
          active: true,
          ext: false,
          sidebar: this.sidebar,
          project: CONSTS.QR_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "Quantitative research",
          route: ROUTING_PREFIX + "request/quantitative",
          icon: "search",
          active: true,
          ext: false,
          sidebar: this.sidebar,
          project: CONSTS.QR_PROJECT_NAME,
          areas: null,
          children: [],
        },
      ],
      active: true,
      ext: false,
      sidebar: this.sidebar,
      project: CONSTS.QR_PROJECT_NAME,
      areas: null,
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
          sidebar: this.sidebar,
          project: CONSTS.QR_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "Department",
          route: ROUTING_PREFIX + "type-request",
          icon: "library_books",
          active: true,
          ext: false,
          sidebar: this.sidebar,
          project: CONSTS.QR_PROJECT_NAME,
          areas: null,
          children: [],
        },
        {
          name: "Ticket Type",
          route: ROUTING_PREFIX + "TicketType",
          icon: "library_books",
          active: true,
          ext: false,
          children: [],
          sidebar: this.sidebar,
          project: CONSTS.QR_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Users",
          route: ROUTING_PREFIX + "users",
          icon: "people",
          active: true,
          children: [],
          ext: false,
          sidebar: this.sidebar,
          project: CONSTS.QR_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Roles",
          route: ROUTING_PREFIX + "roles",
          icon: "people",
          active: true,
          children: [],
          ext: false,
          sidebar: this.sidebar,
          project: CONSTS.QR_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Categories",
          route: ROUTING_PREFIX + "project",
          icon: "people",
          active: true,
          ext: false,
          children: [],
          sidebar: this.sidebar,
          project: CONSTS.QR_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Projects",
          route: ROUTING_PREFIX + "projectsDetails",
          icon: "people",
          active: true,
          ext: false,
          children: [],
          sidebar: this.sidebar,
          project: CONSTS.QR_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Status",
          route: ROUTING_PREFIX + "status",
          icon: "people",
          children: [],
          active: true,
          ext: false,
          sidebar: this.sidebar,
          project: CONSTS.QR_PROJECT_NAME,
          areas: null,
        },
        {
          name: "Quantitative research types",
          route: ROUTING_PREFIX + "QRType",
          icon: "people",
          active: true,
          ext: false,
          children: [],
          sidebar: this.sidebar,
          project: CONSTS.QR_PROJECT_NAME,
          areas: null,
        },

        {
          name: "Attachments",
          route: ROUTING_PREFIX + "Attachments",
          icon: "people",
          active: true,
          ext: false,
          sidebar: this.sidebar,
          children: [],
          project: CONSTS.QR_PROJECT_NAME,
          areas: null,
        },
        {
          name: "FAQs Management",
          route: ROUTING_PREFIX + "faqs",
          icon: "people",
          children: [],
          active: true,
          ext: false,
          sidebar: this.sidebar,
          project: CONSTS.QR_PROJECT_NAME,
          areas: null,
        },
      ],
      active: true,
      ext: false,
      sidebar: this.sidebar,
      project: CONSTS.QR_PROJECT_NAME,
      areas: null,
    },
    {
      name: "Logs",
      route: ROUTING_PREFIX + "logs",
      icon: "text_snippet",
      children: [],
      active: true,
      ext: false,
      sidebar: this.sidebar,
      project: CONSTS.QR_PROJECT_NAME,
      areas: null,
    },
    {
      name: "FAQ",
      route: ROUTING_PREFIX + "help",
      icon: "help",
      children: [],
      active: true,
      ext: false,
      sidebar: this.sidebar,
      project: CONSTS.QR_PROJECT_NAME,
      areas: null,
    },
  ];

  claims: SecurityClaim[] = [];
  claimsData: SecurityClaimData = null;

  constructor(
    private claimVerifier: ClaimVerifier,
    private authService: AuthenticationService
  ) {
    /* if (this.authService.currentUserValue) {
      this.claims = this.authService.currentUserValue.claims;
    }
    if (
      this.claims !== [] &&
      this.claims.find((x) => x.Datas.find((y) => y.Key === Strings.Role))
    ) {
      this.claimsData = this.claims
        .find((x) => x.Datas.find((y) => y.Key === Strings.Role))
        .Datas.find((res) => res.Key === Strings.Role);
    }
    if (this.claimsData.Value !== "Admin") {
    } */
  }

  errorMessage;
  ngOnInit(): void {
    this.authService.currentUser.subscribe(
      (user) => {
        if (user != null) {
          this.verifyMenus(user.claims);
          // deactivate config based on roles instead of areas
          if ((user.QR.roles as string[]).indexOf("Admin") === -1) {
            this.TREE_DATA.find((x) => x.name === "Configuration").active =
              false;
          }
        }
      },
      (err) => {
        this.errorMessage = "Error Loading Claims !";
      }
    );
  }
  verifyMenus(claims): void {
    this.TREE_DATA.forEach((menu) => {
      menu.active = this.claimVerifier.VerifiyWithArea(
        menu.project,
        menu.areas,
        claims
      );
    });
  }
}

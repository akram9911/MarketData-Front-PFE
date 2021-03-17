import { ChangeDetectionStrategy, Component, OnInit } from "@angular/core";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";

@Component({
  selector: "app-header",
  templateUrl: "./header.component.html",
  styleUrls: ["./header.component.scss"],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent implements OnInit {
  constructor(
    private claimVerifier: ClaimVerifier,
    private authService: AuthenticationService
  ) {}

  menus = [
    {
      routerLink: [
        {
          outlets: {
            sidebar: "data-sidebar",
            primary: "data/home",
          },
        },
      ],
      name: "Data",
      icon: "fas fa-database",
      childrenRoutes: [
        {
          routerLink: ["/ref-data"],
        },
        {
          routerLink: ["/pricing-data"],
        },
        {
          routerLink: ["/market-data"],
        },
        {
          routerLink: ["/deals"],
        },
      ],
      projects: ["referential", "marketdata", "pricingdata", "deals"],
      active: false,
    },
    {
      routerLink: [
        {
          outlets: {
            sidebar: "analytics-sidebar",
            primary: "analytics/home",
          },
        },
      ],
      name: "Analytics",
      icon: "fas fa-cog",
      childrenRoutes: [
        {
          routerLink: ["/apps"],
        },
      ],
      projects: ["quanthub"],
      active: false,
    },
    {
      routerLink: [
        {
          outlets: {
            sidebar: "solutions-sidebar",
            primary: "solutions/home",
          },
        },
      ],
      name: "Solutions",
      icon: "fas fa-chart-line",
      childrenRoutes: [],
      projects: ["dealcheck"],
      active: false,
    },
    {
      routerLink: [
        {
          outlets: {
            sidebar: "documentation-sidebar",
            primary: "documentation",
          },
        },
      ],
      name: "Documentation",
      icon: "fas fa-book",
      childrenRoutes: [],
      projects: [],
      active: true,
    },
    {
      routerLink: [
        {
          outlets: {
            sidebar: "security-sidebar",
            primary: "security/home",
          },
        },
      ],
      name: "Security",
      icon: "fas fa-user-lock",
      childrenRoutes: [],
      projects: ["security"],
      active: false,
    },
    {
      routerLink: [
        {
          outlets: {
            sidebar: "support-sidebar",
            primary: "support",
          },
        },
      ],
      name: "Support",
      icon: "fas fa-info-circle",
      childrenRoutes: [],
      projects: ["quantitativeresearch"],
      active: false,
    },
  ];

  verifyMenus(claims): void {
    this.menus.forEach((menu) => {
      menu.active = this.claimVerifier.Verifiy(menu.projects, claims);
    });
  }

  ngOnInit() {
    this.authService.currentUser.subscribe(
      (user) => {
        if (user != null) {
          this.verifyMenus(user.claims);
        }
      },
      (err) => {
        console.log("User Claims Unavailable");
      }
    );
  }
}

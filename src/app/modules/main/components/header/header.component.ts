import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Router } from "@angular/router";
import { ChangePasswordComponent } from "src/app/auth/components/change-password/change-password.component";
import { LoginComponent } from "src/app/auth/components/login/login.component";
import { ProfilInfoComponent } from "src/app/auth/components/profil-info/profil-info.component";
import { LocalUser } from "src/app/auth/models/user.model";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { ClaimVerifier } from "src/app/auth/_helpers/claim-verifier.service";

@Component({
  selector: "app-header",
  templateUrl: "./header.component.html",
  styleUrls: ["./header.component.scss"],
})
export class HeaderComponent implements OnInit {
  @Input() currentUser: LocalUser;
  @Input() navDisabled;
  @Output() toggleSidebar = new EventEmitter<string>();

  hiddenMenus = true;
  constructor(
    private claimVerifier: ClaimVerifier,
    private authService: AuthenticationService,
    private dialog: MatDialog,
    private notification: MatSnackBar,
    private _router: Router
  ) {}

  menus = [
    {
      routerLink: "/data/home",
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
      projects: ["referential", "marketdata", "pricingdata"],
      active: false,
    },
    {
      routerLink: "/business-workspace",
      name: "Business Workspace",
      icon: "fas fa-briefcase",
      childrenRoutes: [
        {
          routerLink: ["/ref-data"],
        },
      ],
      projects: ["quanthub", "deals"],
      active: true,
    },
  ];

  rightMenus = [
    {
      routerLink: "/documentation",
      name: "Documentation",
      icon: "fas fa-book",
      childrenRoutes: [],
      projects: [],
      active: true,
    },
    {
      routerLink: "/security/home",
      name: "Security",
      icon: "fas fa-user-lock",
      childrenRoutes: [],
      projects: ["security"],
      active: false,
    },
    {
      routerLink: "/support",
      name: "Support",
      icon: "fas fa-info-circle",
      childrenRoutes: [],
      projects: ["quantitativeresearch"],
      active: false,
    },
  ];

  verifyMenus(): void {
    this.menus.forEach((menu) => {
      menu.active =
        menu.projects.length > 0
          ? this.currentUser?.projects.some((p) => menu.projects.includes(p))
          : true;
    });
    this.rightMenus.forEach((menu) => {
      menu.active =
        menu.projects.length > 0
          ? this.currentUser?.projects.some((p) => menu.projects.includes(p))
          : true;
    });
    console.log(this.menus)
  }

  ngOnInit() {
    this.authService.currentUser.subscribe(
      (user) => {
        this.currentUser = user;
        this.verifyMenus();
        this.hiddenMenus = user === null;
      },
      (err) => {
        console.log("User Claims Unavailable");
        this.hiddenMenus = true;
      }
    );
  }

  //output handlers
  toggleSidebarHandler() {
    this.toggleSidebar.emit();
  }

  changePassword() {
    const dialogRef = this.dialog.open(ChangePasswordComponent, {
      width: "40%",
    });
  }
  showProfil() {
    const dialogRef = this.dialog.open(ProfilInfoComponent, {
      width: "40%",
    });
  }

  authenticate() {
    const dialogRef = this.dialog.open(LoginComponent, {
      width: "40%",
    });
  }

  signout() {
    this.authService.logout();
    this._router.navigateByUrl("/");
    this.notification.open("Vous êtes déconnecté !", "Ok", {
      duration: 5000,
    });
  }
}

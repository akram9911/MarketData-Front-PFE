import {
  Component,
  ViewChild,
  ChangeDetectorRef,
  HostListener,
} from "@angular/core";
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, Router, RoutesRecognized } from "@angular/router";
import { filter, pairwise } from "rxjs/operators";
import { LocalUser } from "./auth/models/user.model";
import { AuthenticationService } from "./auth/services/authentication.service";
import { ChangePasswordComponent } from "./auth/components/change-password/change-password.component";
import { ProfilInfoComponent } from "./auth/components/profil-info/profil-info.component";
import { LoginComponent } from "./auth/components/login/login.component";
import { SidebarStateService } from "./core/services/singelton/sidebar-state.service";
import { environment } from "src/environments/environment";
import { SignalrService } from "./core/services/signalr/signalr.service";
import { MatSidenav } from "@angular/material/sidenav";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";

@Component({
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"],
})
export class AppComponent {
  title = "PSW";
  opened = false;
  navDisabled = true;
  currentUser: LocalUser;

  pswVersion = environment.VERSION;
  debug = false;

  loading = false;

  @ViewChild("sidenav", { static: true }) sidenav: MatSidenav;

  ngOnInit() {
    /* if (window.innerWidth < 768) {
      this.sidenav.fixedTopGap = 55;
      // this.opened = false;
    } else {

      // this.opened = true;
    } */
    this.sidenav.fixedTopGap = 55;
    this._sidebarState.setIsNavDisabled(true);
    this.opened = false;

    this._sidebarState.isNavDisabled().subscribe((res) => {
      this.navDisabled = !!res;
      this.opened = !res;
      this.cd.detectChanges();
    });

    //this._sidebarState.NavToogle$.asObservable().subscribe((res) => {});

    if (this.currentUser != null) {
      this.debug = this.currentUser.debug;
    }

    if (environment.REALTIME_NOTIFICATIONS) {
      this.signalrService.startConnection();
      this.signalrService.startNotificationListener();
    }
  }

  authenticate() {
    const dialogRef = this.dialog.open(LoginComponent, {
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {});
  }

  signout() {
    this.authenticationService.logout();
    this._router.navigateByUrl("/");
    this.notification.open("Vous êtes déconnecté !", "Ok", {
      duration: 5000,
    });
  }

  previous_route;
  constructor(
    private _sidebarState: SidebarStateService,
    private _router: Router,
    private cd: ChangeDetectorRef,
    private dialog: MatDialog,
    private authenticationService: AuthenticationService,
    private notification: MatSnackBar,
    private signalrService: SignalrService
  ) {
    this.authenticationService.currentUser.subscribe((x) => {
      this.currentUser = x;
    });

    _router.events.subscribe(event => {
      if(event instanceof NavigationStart){
        console.log("AppComponent: in NavigationStart")
        this.loading = true;
      }else {
        console.log("AppComponent: not in NavigationStart")
        this.loading = false
      }
    })
      /* .pipe(
        filter((evt: any) => evt instanceof RoutesRecognized),
        pairwise()
      )
      .subscribe((events: RoutesRecognized[]) => {
        this.previous_route = {
          outlets: {
            primary: events[0].urlAfterRedirects.substring(
              1,
              events[0].urlAfterRedirects.indexOf("(")
            ),
            sidebar: events[0].urlAfterRedirects.substring(
              events[0].urlAfterRedirects.indexOf("(") + 9,
              events[0].urlAfterRedirects.length - 1
            ),
          },
        };
      }); */
  }

  toggleNavIsDisabled(ev) {
    this._sidebarState.NavToogle$.next(ev);
  }

  @HostListener("window:resize", ["$event"])
  onResize(event) {
    if (event.target.innerWidth < 768) {
      this.sidenav.close();
    }
  }

  isBiggerScreen() {
    const width =
      window.innerWidth ||
      document.documentElement.clientWidth ||
      document.body.clientWidth;
    if (width < 768) {
      return true;
    } else {
      return false;
    }
  }

  changePassword() {
    const dialogRef = this.dialog.open(ChangePasswordComponent, {
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {});
  }
  showProfil() {
    const dialogRef = this.dialog.open(ProfilInfoComponent, {
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {});
  }

  toggleSidebar(): void {
    this.sidenav.toggle();
  }
}

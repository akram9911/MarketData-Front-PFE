declare var $: any;

import { Component, OnInit } from "@angular/core";
import { LocalUser } from "src/app/auth/models/user.model";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { environment } from "src/environments/environment";
import { UrlRedirectionService } from "src/app/core/services/url-redirection.service";
import { Store } from "@ngrx/store";
import { selectAuthState } from "src/app/store/app.state";

declare const ParticleNetwork: any;

@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"],
})
export class HomeComponent implements OnInit {
  currentUser: LocalUser;
  constructor(
    private _sss: SidebarStateService,
    private authService: AuthenticationService,
    public _url: UrlRedirectionService,
    private store : Store
  ) {}
    authState
  ngOnInit() {
    this._sss.setIsNavDisabled(true);
    this.authService.currentUser.subscribe((res) => {
      this.currentUser = res;
    });

    const canvasDiv = document.getElementById("particle-canvas");
    const options = {
      particleColor: "#fff",
      background: "assets/imgs/backgrounds/bg.png",
      interactive: true,
      speed: "medium",
      density: "high",
    };
    const particleCanvas = new ParticleNetwork(canvasDiv, options);

    this.authState = this.store.select(selectAuthState);
    this.authState.subscribe((state) => {
      console.log(state)
    });
  }

  downloadAddin() {
    this._url.GoWithToken(environment.ADDIN_URL, false);
  }

  circularSlideJqueryCode(): void {
    let i = 2;

    $(document).ready(function() {
      let radius = 200;
      const fields = $(".itemDot");
      const container = $(".dotCircle");
      const width = container.width();
      radius = width / 2.5;

      const height = container.height();
      let angle = 0,
        step = (2 * Math.PI) / fields.length;
      fields.each(function() {
        const x = Math.round(
          width / 2 + radius * Math.cos(angle) - $(this).width() / 2
        );
        const y = Math.round(
          height / 2 + radius * Math.sin(angle) - $(this).height() / 2
        );

        $(this).css({
          left: x + "px",
          top: y + "px",
        });
        angle += step;
      });

      $(".itemDot").click(function() {
        const dataTab = $(this).data("tab");
        $(".itemDot").removeClass("active");
        $(this).addClass("active");
        $(".CirItem").removeClass("active");
        $(".CirItem" + dataTab).addClass("active");
        i = dataTab;

        $(".dotCircle").css({
          transform: "rotate(" + (360 - (i - 1) * 36) + "deg)",
          transition: "2s",
        });
        $(".itemDot").css({
          transform: "rotate(" + (i - 1) * 36 + "deg)",
          transition: "1s",
        });
      });

      setInterval(function() {
        let dataTab = $(".itemDot.active").data("tab");
        if (dataTab > 6 || i > 6) {
          dataTab = 1;
          i = 1;
        }
        $(".itemDot").removeClass("active");
        $('[data-tab="' + i + '"]').addClass("active");
        $(".CirItem").removeClass("active");
        $(".CirItem" + i).addClass("active");
        i++;

        $(".dotCircle").css({
          transform: "rotate(" + (360 - (i - 2) * 36) + "deg)",
          transition: "2s",
        });
        $(".itemDot").css({
          transform: "rotate(" + (i - 2) * 36 + "deg)",
          transition: "1s",
        });
      }, 5000);
    });
  }

  openEmail() {
    window.open(`mailto:${environment.APP_EMAIL}`);
  }
}

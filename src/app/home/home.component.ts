import { Component, OnInit } from "@angular/core";
import { MatCarouselSlide, MatCarouselSlideComponent } from '@ngmodule/material-carousel';
import { SidebarStateService } from '../services/singelton/sidebar-state.service';
import { LocalUser } from '../auth/models/user.model';
import { AuthenticationService } from '../auth/services/authentication.service';
import { environment } from 'src/environments/environment';


@Component({
  selector: "app-home",
  templateUrl: "./home.component.html",
  styleUrls: ["./home.component.scss"]
})
export class HomeComponent implements OnInit {
  currentUser : LocalUser
  constructor(private _sss: SidebarStateService,
    private authService : AuthenticationService) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(true)
    this.authService.currentUser.subscribe(res => {
      this.currentUser = res
    })
  }

  openEmail(){
    window.open(`mailto:${environment.APP_EMAIL}`)
  }
}

import { Component, OnInit } from "@angular/core";
import { AccountService } from "../users/services/account.service";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-email-confirmation",
  templateUrl: "./email-confirmation.component.html",
  styleUrls: ["./email-confirmation.component.scss"],
})
export class EmailConfirmationComponent implements OnInit {
  errors;
  successFlag = false;

  constructor(
    private _accountService: AccountService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      if (params.get("token") != null && params.get("user") != null) {
        this._accountService
          .ConfirmEmail(+params.get("user"), params.get("token"))
          .subscribe(
            (res) => {
              this.successFlag = true;
            },
            (err) => {
              this.errors = err;
            }
          );
      } else {
      }
    });
  }
}

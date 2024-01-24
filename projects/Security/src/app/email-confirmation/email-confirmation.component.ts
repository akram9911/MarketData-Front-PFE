import { Component, OnInit } from "@angular/core";
import { AccountService } from "../users/services/account.service";
import { ActivatedRoute } from "@angular/router";
import { concatMap, map, mergeMap } from "rxjs/operators";
import { Observable } from "rxjs";
import { Token } from "@angular/compiler";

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
    /*this.route.paramMap.subscribe((params) => {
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
    });*/

    this.getParamUser().pipe(mergeMap(pUser=>this.getParamTokenUser(pUser))).subscribe(
      (params) => {
        if (params.token != null && params.user != null) {
          this._accountService
            .ConfirmEmail(+params.user, params.token)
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
      }
    )
  }

  private getParamUser():Observable<string>{
    return this.route.paramMap.pipe(map(params=>params.get("user")));
  }
  private getParamTokenUser(pUser:string):Observable<{user:string,token:string}>{
    return this.route.queryParamMap.pipe(map(params=>{return {user:pUser,token: params.get("token")}}));
  }
}


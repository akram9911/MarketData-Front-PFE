import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { AddinService } from "../../../addins/services/addin.service";
import { Addin } from "../../../addins/models/addin.model";
import { UserService } from "../../services/user.service";
import { AffectedAddin } from "../../../addins/models/affected-addin.model";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";

@Component({
  selector: "app-addins",
  templateUrl: "./addins.component.html",
  styleUrls: ["./addins.component.scss"],
})
export class AddinsComponent implements OnInit {
  addins: AffectedAddin[] = [];
  allAddins: Addin[] = [];

  selectedAddin: number;
  active: boolean;
  expirationDate: Date;

  constructor(
    public dialogRef: MatDialogRef<AddinsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _addinsService: AddinService,
    private _userService: UserService,
    private snackbar: MatSnackBar
  ) {}

  ngOnInit() {
    this._addinsService.GetAll().subscribe((res) => {
      this.allAddins = res;
    });
    this.getAffectedAddins();
  }

  getAffectedAddins() {
    this._addinsService
      .GetAddinsByUserId(this.data.element.Id)
      .subscribe((res) => {
        this.addins = res;
      });
  }

  AffectAddin() {
    this._userService
      .AffectAddin(
        this.data.element.Id,
        this.selectedAddin,
        this.active,
        this.expirationDate
      )
      .subscribe((res) => {
        this.snackbar.open("Addin bien affecté !", "Ok", {
          duration: 3000,
        });
        this.getAffectedAddins();
      });
  }

  deleteAddin(element: AffectedAddin) {
    this._userService
      .DeleteAddin(this.data.element.Id, element.AddinID)
      .subscribe((res) => {
        this.snackbar.open("Addin bien supprimé !", "Ok", {
          duration: 3000,
        });
        this.getAffectedAddins();
      });
  }

  editAddin(element: AffectedAddin) {
    this.selectedAddin = element.AddinID;
    this.expirationDate = element.ExpirationDate;
    this.active = element.Active;
  }
}

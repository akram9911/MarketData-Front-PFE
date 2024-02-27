import { Component, OnInit, Inject } from "@angular/core";
import { User } from "../../models/user.model";
import { UserService } from "../../services/user.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  // the new model to be added
  u: User = null;
  roleList = [];
  SelectedRole: string;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _uService: UserService
  ) {}

  ngOnInit() {
    this.u = new User();
    /*this.roleList = Object.keys(this.role).filter(
      (type) => isNaN(<any>type) && type !== 'values'
    );*/
  }

  onNoClick() {
    this.dialogRef.close();
  }

  submit() {
    // this.u.Role = Role[this.SelectedRole];
    this.u.ApplicationType = 2;
    this.u.IsActif = false;
    this._uService.Add(this.u).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.dialogRef.close(0);
      }
    );
  }
}

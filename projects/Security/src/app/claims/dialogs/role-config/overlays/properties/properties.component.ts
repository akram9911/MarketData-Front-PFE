import { Component, Inject, OnInit } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { PropertyService } from "projects/Security/src/app/common/services/property.service";
import { PERMISSIONS } from "../../data/permissions";

@Component({
  selector: "app-properties",
  templateUrl: "./properties.component.html",
  styleUrls: ["./properties.component.scss"],
})
export class PropertiesComponent implements OnInit {
  isLoading = true;
  props = [];
  constructor(
    public dialogRef: MatDialogRef<PropertiesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private propService: PropertyService
  ) {}

  ngOnInit(): void {
    this.fillLists();
  }

  fillLists(): void {
    this.isLoading = true;
    this.propService
      .GetByEntityId(this.data.Entity.Id)
      .subscribe(
        (res) => {
          this.props = res.map((x) => {
            return {
              Property: x,
              Permissions: PERMISSIONS.filter(x => x.Name == "Read" || x.Name == "Update").map(per => {
                return   {
                  Name: per.Name,
                  Value: true,
                  Description: per.Description,
                  Disabled: per.Name == "Read" ? true : false,
                };
              }),
            };
          });

          this.isLoading = false;
        },
        (err) => {
          this.isLoading = false;
          this.props = [];
        }
      );
  }

  onNoClick(): void {
    this.dialogRef.close(null);
  }
}

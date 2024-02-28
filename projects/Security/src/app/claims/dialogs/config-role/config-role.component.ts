import { Component, Inject, OnInit } from '@angular/core';
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from '@angular/material/legacy-dialog';
import { Role } from '../../../roles/models/role.model';
import { RoleService } from '../../../roles/services/role.service';

@Component({
  selector: 'app-config-role',
  templateUrl: './config-role.component.html',
  styleUrls: ['./config-role.component.scss']
})
export class ConfigRoleComponent implements OnInit {

  roles  : Role[] = []
  roleProjects = []
  selectedRole;
  constructor(public dialogRef: MatDialogRef<ConfigRoleComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private roleService : RoleService
    ) { }


  ngOnInit(): void {
    this.fillLists();
  }

  fillLists() : void {
    this.roleService.GetAll().subscribe(res => {
      this.roles = res
    }, err => {
      this.roles = []
    })
  }

  addRoleProject() : void{
    this.roleProjects.push({
      Role : this.selectedRole,
      Permissions : {update : true , readonly : false , delete : false}
    })
  }

  onNoClick(){
    this.dialogRef.close();
  }

}

export const PERMISSIONS = [
  {
    Name: "Create",
    Id: 1,
    Description: "No description yet !",
    DefaultPermissionId: null,
    Exclusive : false,
    ProjectPermission : false
  },
  {
    Name: "Update",
    Id: 2,
    Description: "No description yet !",
    DefaultPermissionId: null,
    Exclusive : false,
    ProjectPermission : true
  },
  {
    Name: "Read",
    Id: 3,
    Description: "No description yet !",
    DefaultPermissionId: null,
    Exclusive : false,
    ProjectPermission : false
  },
  {
    Name: "Read Only",
    Id: 11,
    Description: "No description yet !",
    DefaultPermissionId: true,
    Exclusive : true,
    ProjectPermission : true
  },
  {
    Name: "Delete",
    Id: 4,
    Description: "No description yet !",
    DefaultPermissionId: null,
    Exclusive : false,
    ProjectPermission : false
  },
  {
    Name: "Audit",
    Id: 6,
    Description: "No description yet !",
    DefaultPermissionId: null,
    Exclusive : false,
    ProjectPermission : false
  },
  {
    Name: "Full Access",
    Id: 5,
    Description: "No description yet !",
    DefaultPermissionId: null,
    Exclusive : true,
    ProjectPermission : true

  },
  {
    Name: "Export",
    Id: 7,
    Description: "No description yet !",
    DefaultPermissionId: 3,
    Exclusive : false,
    ProjectPermission : false
  },
  {
    Name: "Seed",
    Id: 8,
    Description: "No description yet !",
    DefaultPermissionId: 2,
    Exclusive : false,
    ProjectPermission : false
  },
  {
    Name: "Job",
    Id: 9,
    Description: "No description yet !",
    DefaultPermissionId: 2,
    Exclusive : false,
    ProjectPermission : false
  },
  {
    Name: "Compute",
    Id: 10,
    Description: "No description yet !",
    DefaultPermissionId: 2,
    Exclusive : false,
    ProjectPermission : false
  },
];

import { MatTableDataSource, MatSort } from '@angular/material';

export class PSWTableDataSource<T> extends MatTableDataSource<T>{
  constructor(initialData?: T[], sort? : MatSort){
    super(initialData);
    this.sort = sort;
    this.sortingDataAccessor = this.getPropertyByPath;
  }

  getPropertyByPath(obj: Object, pathString: string){
    if(obj && obj != "__") {
      return pathString.split('.').reduce((o, i) =>  o != null ? o[i] : '', obj);
    }
  }
}

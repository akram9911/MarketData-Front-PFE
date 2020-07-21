import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SidebarStateService {

  private isNavDisabled$ = new Subject()

  isNavDisabled(){
    return this.isNavDisabled$
  }

  setIsNavDisabled(val : boolean){
    this.isNavDisabled$.next(val)
  }

  constructor() { }
}

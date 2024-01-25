import { Injectable } from '@angular/core';
import { BasicServiceFactory, BasicTypes } from './basic-factory';

@Injectable({
  providedIn: 'root'
})
export class BasicTypeGetterService {

  constructor(private _basicFactory : BasicServiceFactory) { }

  getAll(type : BasicTypes) {
    const basicService = this._basicFactory.Get(type);
    return basicService.getAll();
  }


  getById(type : BasicTypes , id : number) {
    const basicService = this._basicFactory.Get(type);
    return basicService.GetById(id);
  }
}

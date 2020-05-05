import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { ImportEntity } from '../models/entity-import.enum';

@Injectable({
  providedIn: 'root'
})
export class ImportFactoryService {

  constructor(protected http: HttpClient, protected datePipe: DatePipe) { }


}

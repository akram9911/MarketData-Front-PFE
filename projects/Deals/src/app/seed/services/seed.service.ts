import { BondSeedDto } from './../models/bond-seed-dto.model';
import { environment } from 'src/environments/environment';
import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiService } from 'src/app/core/services/api.service';
import { HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EquitySeedDto } from '../models/equity-seed-dto.model';

@Injectable({
  providedIn: 'root'
})
export class SeedService  extends ApiService<any>{

  constructor(protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe);
    this.api_url = environment.DEALS_API_URL;
  }

  public seedBonds( seed : BondSeedDto) : Observable<any> {
    return this.postAny("/Data/Seed", seed);
  }

  public seedEquities( seed : EquitySeedDto) : Observable<any> {
    return this.postAny("/Data/Seed", seed);
  }

}

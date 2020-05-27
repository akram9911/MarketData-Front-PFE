import { Injectable } from '@angular/core';
import { Category } from '../models/category.model';
import { ApiService } from 'src/app/core/services/api.service';
import { HttpClient } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { environment } from 'src/environments/environment';
import { Observable } from 'rxjs';
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../helpers/routes";

@Injectable({
  providedIn: 'root'
})
export class CategoryService  extends ApiService<Category>{

  constructor(protected http: HttpClient, protected datePipe: DatePipe) {
    super(http, datePipe);
    this.api_url = environment.DOCUMENTATION_API_URL;
  }

  public GetAll(
  ): Observable<Category[]> {
    return super.getAnyList<Category>(
      Routes.api_categories_prefix
    );
  }
}

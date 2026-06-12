import { Component, OnInit } from '@angular/core';
import * as moment from 'moment';
import { SenegalYieldCurvesService } from './services/senegal-yield-curves.service';

@Component({
  selector: 'app-senegal-yield-curves',
  templateUrl: './senegal-yield-curves.component.html',
  styleUrls: ['./senegal-yield-curves.component.css']
})
export class SenegalYieldCurvesComponent implements OnInit {
  message = '';
  rows: any[] = [];

  startDate: Date | null = null;
  endDate: Date | null = null;

  pageSize = 19;
  currentPage = 0;
  pageSizeOptions = [19, 38, 57, 1000];

  private readonly storagePageSizeKey = 'senegal-yield-curves-page-size';

  constructor(private senegalYieldCurvesService: SenegalYieldCurvesService) {}

  ngOnInit(): void {
  const savedPageSize = localStorage.getItem(this.storagePageSizeKey);

  const allowedSizes = [19, 38, 57, 1000];

  if (savedPageSize && allowedSizes.includes(Number(savedPageSize))) {
    this.pageSize = Number(savedPageSize);
  } else {
    this.pageSize = 19;
    localStorage.setItem(this.storagePageSizeKey, '19');
  }
}

  generate(): void {
  if (!this.startDate || !this.endDate) {
    this.message = 'Please select a start date and an end date.';
    return;
  }

  const importStart = moment(this.startDate).format('YYYY-MM-DD');
  const importEnd = moment(this.endDate).format('YYYY-MM-DD');

  const searchStart = moment(this.startDate).format('YYYYMMDD[T]HHmmss');
  const searchEnd = moment(this.endDate).format('YYYYMMDD[T]HHmmss');

  this.message = 'Generating data from UMOA...';

  this.senegalYieldCurvesService
    .importSenegalYieldCurveRange(importStart, importEnd)
    .subscribe({
      next: (importResponse: any) => {
        this.message = 'Loading generated data...';

        this.senegalYieldCurvesService.generate(searchStart, searchEnd).subscribe({
          next: (response: any) => {
            if (!Array.isArray(response) || response.length === 0) {
              this.rows = [];
              this.currentPage = 0;
              this.message = 'No data found for the selected range.';
              return;
            }

            this.rows = response
              .map((item: any) => ({
                id: item.ID,
                maturite: item.Maturite,
                coupon: item.Coupon,
                lissage: item.Lissage,
                tradeDate: item.TradeDate,
                createdOn: item.CreatedOn,
                country: item.Country,
                sourceUrl: item.SourceUrl
              }))
              .sort((a: any, b: any) => {
                const dateCompare =
                  new Date(a.tradeDate).getTime() - new Date(b.tradeDate).getTime();

                if (dateCompare !== 0) {
                  return dateCompare;
                }

                return this.getMaturityOrder(a.maturite) - this.getMaturityOrder(b.maturite);
              });

            this.currentPage = 0;

            

            this.message = `${this.rows.length} rows loaded successfully.`;

            localStorage.setItem(this.storagePageSizeKey, String(this.pageSize));
          },
          error: () => {
            this.rows = [];
            this.currentPage = 0;
            this.message = 'Generation completed, but no data found for the selected range.';
          }
        });
      },
      error: () => {
        this.rows = [];
        this.currentPage = 0;
        this.message = 'Error while generating data from UMOA.';
      }
    });
}

  private getMaturityOrder(maturite: string): number {
    if (!maturite) {
      return 999999;
    }

    const value = maturite.trim().toLowerCase();
    const match = value.match(/^(\d+)\s+(mois|an|ans)$/);

    if (!match) {
      return 999999;
    }

    const amount = Number(match[1]);
    const unit = match[2];

    return unit === 'mois' ? amount : amount * 12;
  }

  get pagedRows(): any[] {
    const start = this.currentPage * this.pageSize;
    const end = start + this.pageSize;
    return this.rows.slice(start, end);
  }

  get totalItems(): number {
    return this.rows.length;
  }

  get totalPages(): number {
    return Math.ceil(this.totalItems / this.pageSize);
  }

  changePageSize(size: number | string): void {
  const newSize = Number(size);

  if (!this.pageSizeOptions.includes(newSize)) {
    return;
  }

  this.pageSize = newSize;
  this.currentPage = 0;

  localStorage.setItem(this.storagePageSizeKey, String(this.pageSize));
}

  goToPreviousPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
    }
  }

  goToNextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
    }
  }
}
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CountryService {
  private countryData = new BehaviorSubject<any>(null);
  public countryData$ = this.countryData.asObservable();

  setCountryData(data: any) {
    this.countryData.next(data);
  }

  getCountryData(): Observable<any> {
    return this.countryData$;
  }
}

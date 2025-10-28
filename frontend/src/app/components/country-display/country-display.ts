import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CountryService } from '../../services/country';

@Component({
  selector: 'app-country-display',
  imports: [CommonModule],
  templateUrl: './country-display.html',
  styleUrl: './country-display.css'
})
export class CountryDisplay implements OnInit {
  country: any = null;

  constructor(private countryService: CountryService) { }

  ngOnInit() {
    this.countryService.getCountryData().subscribe(data => {
      this.country = data;
    })
  }
}

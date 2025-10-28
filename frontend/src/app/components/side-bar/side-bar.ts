import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CountryService } from '../../services/country';
import { CountryDisplay } from "../country-display/country-display";
import { SearchButton } from "../search-button/search-button";


@Component({
  selector: 'app-side-bar',
  standalone: true,
  imports: [FormsModule, CountryDisplay],
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.css'
})
export class SideBar {
  country = '';
  isMinimized = false;

  constructor(private countryService: CountryService) { }

  toggleMinimize() {
    this.isMinimized = !this.isMinimized;
  }

  async onSubmit(event: Event) {
    console.log("ON SUBMIT")
    console.log("Country:", this.country)
    event.preventDefault();
    try {
      const response = await fetch(`http://127.0.0.1:8000/country/?country=${this.country}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      console.log('Server response:', data);

      this.countryService.setCountryData(data[0]); // Pass first result
    } catch (err) {
      console.error('Error submitting form:', err);
    }
  }
}

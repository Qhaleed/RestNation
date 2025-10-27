// import { Component } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { CountryService } from '../country';

// @Component({
//   selector: 'app-form',
//   standalone: true,
//   imports: [FormsModule],
//   templateUrl: './form.html',
//   styleUrls: ['./form.css']
// })
// export class Form {
//   country = '';

//   constructor(private countryService: CountryService) { }

//   async onSubmit(event: Event) {
//     console.log("ON SUBMIT")
//     console.log("Country:", this.country)
//     event.preventDefault();

//     try {
//       const response = await fetch(`/v3.1/name/${this.country}`, {
//         method: 'GET',
//         headers: {
//           'Content-Type': 'application/json',
//         }
//       });

//       if (!response.ok) {
//         throw new Error(`Request failed with status ${response.status}`);
//       }

//       const data = await response.json();
//       console.log('Server response:', data);
//       this.countryService.setCountryData(data[0]); // Pass first result
//     } catch (err) {
//       console.error('Error submitting form:', err);
//     }
//   }
// }

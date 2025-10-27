import { Component, AfterViewInit, OnInit, OnDestroy } from '@angular/core';
import * as L from 'leaflet';
import { CountryService } from '../../services/country';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-map',
  imports: [],
  templateUrl: './map.html',
  styleUrl: './map.css'
})
export class Map implements AfterViewInit, OnInit, OnDestroy {

  private map!: L.Map;
  private currentMarker?: L.Marker;
  private countrySubscription?: Subscription;

  constructor(private countryService: CountryService) { }

  ngOnInit(): void {
    // Subscribe to country data changes
    this.countrySubscription = this.countryService.getCountryData().subscribe(country => {
      if (country && country.capitalInfo?.latlng) {
        this.updateMapToCapital(country);
      }
    });
  }

  ngAfterViewInit(): void {
    this.initMap();
  }

  ngOnDestroy(): void {
    if (this.countrySubscription) {
      this.countrySubscription.unsubscribe();
    }
  }

  private initMap(): void {
    // Default location as philippines
    let location: number[] = [12.33, 122.07]
    let zoom: number = 5.5;

    // Center: latitude, longitude, zoom
    this.map = L.map('map', {
      minZoom: 2,
      maxZoom: 19
    }).setView([location[0], location[1]], zoom);

    // OSM Tile Layer
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
      minZoom: 2,
      attribution: '© opentopomap contributors'
    }).addTo(this.map);
  }

  private updateMapToCapital(country: any): void {
    if (!this.map) return;

    const capitalLat = country.capitalInfo.latlng[0];
    const capitalLng = country.capitalInfo.latlng[1];
    const capitalName = country.capital?.[0] || 'Capital';
    const countryName = country.name.common;

    // Remove previous marker if exists
    if (this.currentMarker) {
      this.map.removeLayer(this.currentMarker);
    }

    // Fly to the capital with animation
    this.map.flyTo([capitalLat, capitalLng], 10, {
      duration: 2,
      easeLinearity: 0.5
    });

    // Add marker at capital
    this.currentMarker = L.marker([capitalLat, capitalLng])
      .addTo(this.map)
      .bindPopup(`<b>${capitalName}</b><br>${countryName}`)
      .openPopup();
  }
}

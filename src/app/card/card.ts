import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Service1 } from '../service1';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {

  //  repeat=Array.from({length:6})
  products: any[] = [];
  //api service inte object anu ivde create chythirikunath
  constructor(private service1: Service1) { }
  ngOnInit() {
    console.log('Card Component Initialized');
    this.service1.getProduct().subscribe({
      next: (data: any) => {
        console.log('Data received:', data);
        if (data && data.products) {
          this.products = data.products;
          console.log('Products assigned:', this.products.length);
        } else {
          console.error('Invalid data structure:', data);
        }
      },
      error: (err) => {
        console.error('API Error:', err);
      }
    });
  }
}

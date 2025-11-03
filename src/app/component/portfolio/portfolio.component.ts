import { Component } from '@angular/core';
import { HeadLineComponent } from '../shared/head-line/head-line.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, HeadLineComponent],
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.css'],
})
export class PortfolioComponent {
  items = [
    { image: 'images/poert1.png' },
    { image: 'images/port2.png' },
    { image: 'images/port3.png' },
    { image: 'images/poert1.png' },
    { image: 'images/port2.png' },
    { image: 'images/port3.png' },
  ];

  selectedImage: string | null = null;

  openImage(item: any) {
    this.selectedImage = item.image;
  }

  closeImage() {
    this.selectedImage = null;
  }
}

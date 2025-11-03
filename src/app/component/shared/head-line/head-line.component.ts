import { Component, Input } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-head-line',
  imports: [],
  templateUrl: './head-line.component.html',
  styleUrl: './head-line.component.css',
})
export class HeadLineComponent {
  @Input({ required: true }) title: string = '';
}

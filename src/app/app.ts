import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MetricsComponent } from './metrics/metrics';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MetricsComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-project1');
}

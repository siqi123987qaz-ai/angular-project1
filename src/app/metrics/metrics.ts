import { Component, ChangeDetectionStrategy, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MetricsService } from '../metrics';
import { Metric } from '../metric.model';
import { Observable, BehaviorSubject, combineLatest, map, scan, startWith, EMPTY, catchError, switchMap, timer } from 'rxjs';

@Component({
  selector: 'app-metrics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './metrics.html',
  styleUrl: './metrics.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MetricsComponent implements OnInit, OnDestroy {
  private filterSubject = new BehaviorSubject<string>('all');
  filteredMetrics$!: Observable<Metric[]>;

  constructor(private metricsService: MetricsService) {}

  ngOnInit() {
    this.filteredMetrics$ = this.metricsService.getInitialMetrics().pipe(
      switchMap((initialData: Metric[]) => {
        
        // 2. Simulate live updates every 3 seconds using an RxJS timer
        return timer(0, 3000).pipe(
          scan((acc: Metric[]) => {
            // Randomly pick one metric to modify to simulate real-time shifts
            const randomIndex = Math.floor(Math.random() * acc.length);
            const updatedMetrics = [...acc];
            
            if (updatedMetrics[randomIndex]) {
              // Generate a new random value between 10% and 95%
              const newValue = Math.floor(Math.random() * 85) + 10;
              
              // Dynamically recalculate severity based on the new value
              let newSeverity: 'info' | 'warning' | 'critical' = 'info';
              if (newValue >= 85) newSeverity = 'critical';
              else if (newValue >= 70) newSeverity = 'warning';

              // Apply the simulated updates
              updatedMetrics[randomIndex] = {
                ...updatedMetrics[randomIndex],
                value: newValue,
                severity: newSeverity,
                timestamp: Date.now() // Fresh timestamp
              };
            }
            return updatedMetrics;
          }, initialData)
        );
      }),
      // 3. Combine the simulated live data stream with your filter UI controls
      switchMap((liveData: Metric[]) => {
        return this.filterSubject.pipe(
          map(filterVal => {
            if (filterVal === 'all') return liveData;
            return liveData.filter(m => m.severity === filterVal);
          })
        );
      })
    );
  }

  setFilter(severity: string) {
    this.filterSubject.next(severity);
  }

  trackById(index: number, metric: Metric) {
    return metric.id;
  }

  ngOnDestroy() {
    this.metricsService.closeConnection();
  }
}


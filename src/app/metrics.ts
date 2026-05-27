import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { webSocket, WebSocketSubject } from 'rxjs/webSocket';
import { Metric } from './metric.model';

@Injectable({
  providedIn: 'root',
})
export class MetricsService {
  private socket$!: WebSocketSubject<Metric>;

  constructor(private http: HttpClient) {}

  getInitialMetrics(): Observable<Metric[]> {
    return this.http.get<Metric[]>('/metrics.json');
  }

  getLiveUpdates(): Observable<Metric> {
    if (!this.socket$) {
      this.socket$ = webSocket<Metric>('ws://localhost:8080/metrics-stream');
    }
    return this.socket$.asObservable();
  }

  closeConnection() {
    if (this.socket$) {
      this.socket$.complete();
    }
  }
}

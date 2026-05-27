export interface Metric {
  id: string;
  type: 'CPU' | 'Memory' | 'Network';
  value: number;
  severity: 'info' | 'warning' | 'critical';
  timestamp: number;
}
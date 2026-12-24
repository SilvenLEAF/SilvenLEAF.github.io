import type { Metric } from 'web-vitals';

// Reporting is opt-in; no visitor data is sent to an external service.
export default function reportWebVitals(onMetric: (metric: Metric) => void) {
  void import('web-vitals').then(({ onCLS, onINP, onLCP }) => {
    onCLS(onMetric);
    onINP(onMetric);
    onLCP(onMetric);
  });
}

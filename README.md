# 📊 Real-Time System Metrics Portal

A high-performance, mobile-responsive Angular web portal built with TypeScript that displays real-time system metrics (CPU, Memory, and Network) fetched from a local configuration and managed via asynchronous streams.

## 🚀 Core Features & Assignment Requirements

- **Initial REST Fetch:** Executes a baseline data load from the project's internal data source (`public/metrics.json`) upon component initialization.
- **Simulated Real-Time Streams:** Leverages an RxJS-driven background routine to dynamically update metric values, calculate severity states, and refresh timestamps every 3 seconds to simulate a live server connection.
- **Reactive Severity Filtering:** Features quick-toggle UI controls to filter active system logs by severity state (`Info`, `Warning`, `Critical`, or `All`) on the fly.
- **Mobile-First Responsive Layout:** Implements a fluid CSS Grid architecture that rearranges components automatically for smartphone, tablet, and desktop viewports.

## 🛠️ Performance & Architecture Highlights

This solution was explicitly designed around optimal frontend performance and strict resource management:

1. **Zero Memory Leaks:** Bound entirely to the UI layout using the Angular `| async` pipe, ensuring data streams auto-unsubscribe and clean up resources when components are unmounted.
2. **Preventing Unnecessary Re-renders:** Configured with `ChangeDetectionStrategy.OnPush` and a custom `trackById` template tracker. Angular skips intensive change-detection loops and *only* repaints the precise card that receives a data mutation.
3. **Decoupled Service Layers:** Business and connection logic are isolated within `MetricsService`. Transitioning from local simulation to a live socket endpoint (`ws://localhost:8080/metrics-stream`) requires changing only a single data provider.

---

## 💻 Development Commands

### Start the Local Server
To start the local development server and run the portal, use:
```bash
ng serve
```
Once active, navigate your browser to `http://localhost:4200/`.

### Running Unit Tests
This project utilizes the high-performance **Vitest** test runner for unit tests. To execute the test suite, run:
```bash
ng test
```

### Production Build
To compile the project and optimize production performance artifacts into the `dist/` directory, run:
```bash
ng build
```
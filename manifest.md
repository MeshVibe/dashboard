---
name: dashboard
description: Unified HTML dashboard aggregating status, reports, and events
cli: dashboard
data_dir: ~/mesh-vibe/data/dashboard
version: 0.1.0
reports:
  - name: MeshVibe Dashboard
    path: ~/mesh-vibe/data/dashboard/index.html
health_check: dashboard status
depends_on:
  - registry
  - eventlog
---

Dashboard pulls data from the Registry (service health), EventLog (recent activity), and each bot's reports to produce a single HTML page showing the state of the entire ecosystem.

## Sections

- **Service Status**: health of all registered services (from Registry)
- **Recent Events**: activity feed (from EventLog)
- **Reports**: links to each bot's latest HTML report
- **Alerts**: recent notifications and their status

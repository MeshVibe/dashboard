# Dashboard

Unified HTML dashboard aggregating status, reports, and events from the MeshVibe ecosystem.

Dashboard is the single pane of glass for MeshVibe. It pulls data from the Registry (service health), EventLog (recent activity), and each bot's reports to produce a single HTML page showing the state of the entire ecosystem. The dashboard is regenerated on a schedule by Heartbeat.

## Sections

- **Service Status** — health of all registered services (from Registry)
- **Recent Events** — activity feed (from EventLog)
- **Reports** — links to each bot's latest HTML report
- **Alerts** — recent notifications and their status

## CLI Commands

```
dashboard build    # Regenerate the dashboard HTML
dashboard open     # Build and open in browser
dashboard status   # Show last build time and stats
dashboard init     # Install Claude Code skill
```

## Development

```bash
npm install
npm run build
npm test
```

## License

MIT

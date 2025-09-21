# CEO Dashboard

Ein modernes CEO Command Center basierend auf React, TypeScript und Vite. Das Interface spiegelt den Aufbau des "CEO Dashboard Pro"-Previews wider und ist bereit für die Anbindung externer Systeme über API-Schnittstellen.

## Funktionsumfang

- **Executive Summary** – Kennzahlen-Kacheln mit Trendindikatoren für Umsatz, Marge, NPS und Burn Rate.
- **Wachstums- & Profitabilitätsanalyse** – Realtime-fähige Chart-Komponente auf Basis von Recharts mit Umsatz, Zielvorgabe und operativem Ergebnis.
- **Strategische Pipeline** – Tabelle mit Abschlusswahrscheinlichkeit, nächsten Schritten und aggregierter Pipeline-Summe.
- **Initiativen & Team Health** – Fortschrittsanzeigen und Puls-Checks der wichtigsten Leadership-Bereiche.
- **Operations & Updates** – Fokusliste kritischer Programme sowie Executive-Newsfeed.
- **Treasury & Integrationen** – Cash-/Runway-Snapshot plus API-ready Integrationskarten mit Sync-Trigger.

Alle Daten werden über einen simulierten API-Layer (`src/services/dashboardApi.ts`) geladen. Dadurch lässt sich das Dashboard später unkompliziert an echte Endpunkte anbinden.

## Entwicklung starten

```bash
npm install
npm run dev
```

Der Dev-Server läuft anschließend unter [http://localhost:5173](http://localhost:5173).

## Builds & Qualitätssicherung

```bash
# Produktionsbuild
npm run build

# Statisches Linting
npm run lint
```

## Projektstruktur

```
src/
├── components/        # UI-Bausteine wie Charts, Karten und Tabellen
├── hooks/             # Custom Hook für das Laden/Aktualisieren der Dashboard-Daten
├── services/          # Mock-API mit strukturierten Typdefinitionen
├── App.tsx            # Zusammensetzen des Dashboards
└── index.css          # Globales Styling & Farbdefinitionen
```

## API-Anbindung

- `fetchDashboardSnapshot()` kapselt alle Kennzahlen in einem Promise – hier können echte REST- oder GraphQL-Calls implementiert werden.
- `triggerIntegrationSync()` zeigt exemplarisch, wie Interaktionen mit Integrationen/Connectors aussehen können.
- Der Hook `useDashboardData` übernimmt Fehlermanagement, Refresh-Handling und stellt die Daten den Komponenten zur Verfügung.

## Lizenz

Mitgelieferte Mock-Daten dienen ausschließlich Demonstrationszwecken. Für produktive Einsätze bitte eigene Datenquellen verwenden.

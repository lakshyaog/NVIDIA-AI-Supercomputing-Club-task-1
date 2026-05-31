# Intergalactic Shipyard Dashboard

A responsive React dashboard that displays spaceship inventory from a chaotic API with inconsistent data formats.

## Features

- **Data Normalization**: Handles inconsistent key names (camelCase, snake_case, PascalCase), mixed data types, missing fields, and deeply nested attributes
- **Critical Alert Detection**: Ships with `capacity > 100` AND `core_type === "plasma"` pulse with a red CSS animation
- **Search & Filter**: Filter by critical/normal status, search by ship name, class, or core type
- **Responsive Grid**: Adapts from 1 to 4 columns based on viewport width
- **Status Color Coding**: Visual badges for ship status and engine core types

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Vanilla CSS animations (keyframes)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
src/
├── App.jsx                    # Main app with data fetching & filtering
├── main.jsx                   # Entry point
├── index.css                  # Tailwind + custom styles
├── components/
│   ├── Header.jsx             # Dashboard header
│   ├── StatsBar.jsx           # Stats summary (total, critical, normal)
│   ├── FilterBar.jsx          # Filter buttons + search input
│   └── ShipCard.jsx           # Individual ship card component
└── utils/
    └── normalizeShips.js      # Data cleaning & normalization logic
```

## Data Normalization Strategy

The `normalizeShip()` function handles:
- **Key variations**: Tries multiple possible keys (`shipName`, `ship_name`, `ShipName`)
- **Price parsing**: Strips `$`, commas, "credits", handles "100M" shorthand
- **Capacity parsing**: Handles "150 souls", "5000 tons", numeric strings
- **Null safety**: Optional chaining for deeply nested `technical_specs.engine_data.core_type`
- **Non-numeric values**: Gracefully handles "Unknown", "Priceless", "Variable"

## Critical Alert Logic

A ship triggers the red pulse animation when BOTH conditions are met:
1. `capacity > 100` (after numeric parsing)
2. `core_type === "plasma"` (extracted from nested `technical_specs.engine_data.core_type`)

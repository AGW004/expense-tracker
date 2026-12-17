
# Expense Tracker

A simple JavaScript application that tracks expenses, calculates totals by category, and identifies the largest expense. It also validates amounts and descriptions before adding an expense.

## Running the Project

This project uses ES modules and must be served over HTTP instead of opening index.html directly.

Run:

```bash
npx serve
```

Open the localhost address displayed in the terminal.

## Project Structure

- `index.html` — HTML structure and CSS styling.
- `src/money.js` — Formats currency, converts dollars to cents, and validates amounts.
- `src/analysis.js` — Calculates totals, category totals, and the largest expense.
- `src/render.js` — Displays expense rows and summaries.
- `src/main.js` — Manages application state and event listeners.

## Module Exports

Named exports allow individual functions to be imported as needed. The rendering module uses a default export for renderSummary because it is the main summary display function.

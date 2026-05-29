# brett - Global Markets Intelligence

A real-time finance application that provides intelligent market insights, cross-market signals, and portfolio recommendations.

## Features

- **Global Market Movers**: Real-time tracking of major indices across US, Europe, Asia, and Latin America
- **Policy Indicators**: Monitor central bank rates, inflation, unemployment, and GDP growth from major economies
- **Cross-Market Signals**: AI-powered analysis of how events in one market affect others
- **Portfolio Rebalancing**: Data-driven recommendations for optimal asset allocation

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript
- **Deployment**: Vercel

## Market Data Sources

- **Finnhub API**: Real-time stock quotes and market data (60 calls/min free tier)
- **FRED API**: Federal Reserve economic indicators
- **IMF Data API**: International economic indicators

## Cross-Market Analysis

The app analyzes correlations between global markets to provide actionable insights:

- China economic data → US tech sector impact
- European policy changes → Emerging markets effects
- Currency movements → International investment opportunities
- Central bank policy divergence → Regional market impacts

## Design Philosophy

- **Clean & Minimal**: No chat bubbles, no AI gradients - just data
- **Information Density**: Maximum insight in minimum space
- **Professional**: Inspired by Bloomberg Terminal and modern fintech apps
- **Fast**: 5-minute cache, optimized builds, edge deployment

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Environment Variables

```bash
FINNHUB_API_KEY=your_api_key_here
```

## License

MIT

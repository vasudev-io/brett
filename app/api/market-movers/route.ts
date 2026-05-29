import { NextResponse } from 'next/server';

// Using Finnhub API (60 calls/min free tier)
const FINNHUB_API_KEY = process.env.FINNHUB_API_KEY || 'ctdlnopr01qqvs6fk5r0ctdlnopr01qqvs6fk5rg';

interface MarketMover {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  market: string;
  volume?: number;
}

// Major indices to track across markets
const INDICES = [
  // US
  { symbol: 'SPY', market: 'US', name: 'S&P 500' },
  { symbol: 'QQQ', market: 'US', name: 'NASDAQ' },
  { symbol: 'DIA', market: 'US', name: 'Dow Jones' },
  // Europe
  { symbol: 'EWG', market: 'Europe', name: 'Germany DAX' },
  { symbol: 'EWU', market: 'Europe', name: 'UK FTSE' },
  // Asia
  { symbol: 'FXI', market: 'Asia', name: 'China Large Cap' },
  { symbol: 'EWJ', market: 'Asia', name: 'Japan Nikkei' },
  { symbol: 'EWY', market: 'Asia', name: 'South Korea' },
  // Emerging
  { symbol: 'EWZ', market: 'Latin America', name: 'Brazil' },
  { symbol: 'EWW', market: 'Latin America', name: 'Mexico' },
];

async function fetchQuote(symbol: string) {
  try {
    const response = await fetch(
      `https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${FINNHUB_API_KEY}`,
      { next: { revalidate: 300 } } // Cache for 5 minutes
    );

    if (!response.ok) {
      console.error(`Failed to fetch quote for ${symbol}:`, response.statusText);
      return null;
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching quote for ${symbol}:`, error);
    return null;
  }
}

async function fetchProfile(symbol: string) {
  try {
    const response = await fetch(
      `https://finnhub.io/api/v1/stock/profile2?symbol=${symbol}&token=${FINNHUB_API_KEY}`,
      { next: { revalidate: 3600 } } // Cache for 1 hour
    );

    if (!response.ok) return null;
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching profile for ${symbol}:`, error);
    return null;
  }
}

export async function GET() {
  try {
    const movers: MarketMover[] = [];

    // Fetch quotes for all indices
    for (const index of INDICES) {
      const quote = await fetchQuote(index.symbol);

      if (quote && quote.c) {
        movers.push({
          symbol: index.symbol,
          name: index.name,
          price: quote.c,
          change: quote.d,
          changePercent: quote.dp,
          market: index.market,
          volume: quote.v || 0,
        });
      }
    }

    // Sort by absolute change percentage
    const sortedMovers = movers.sort((a, b) =>
      Math.abs(b.changePercent) - Math.abs(a.changePercent)
    );

    return NextResponse.json({
      movers: sortedMovers,
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error in market-movers API:', error);
    return NextResponse.json(
      { error: 'Failed to fetch market data' },
      { status: 500 }
    );
  }
}

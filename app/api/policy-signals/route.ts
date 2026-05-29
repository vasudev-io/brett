import { NextResponse } from 'next/server';

// Using FRED API (Federal Reserve Economic Data) - free, no key required for basic access
// And IMF Data API for international indicators

interface PolicySignal {
  country: string;
  indicator: string;
  value: number;
  change: number;
  trend: 'rising' | 'falling' | 'stable';
  impact: 'positive' | 'negative' | 'neutral';
  lastUpdated: string;
}

// Key economic indicators to track
const FRED_INDICATORS = [
  { id: 'FEDFUNDS', name: 'Fed Funds Rate', country: 'US' },
  { id: 'CPIAUCSL', name: 'CPI Inflation', country: 'US' },
  { id: 'UNRATE', name: 'Unemployment Rate', country: 'US' },
  { id: 'GDP', name: 'GDP', country: 'US' },
];

async function fetchFredData(seriesId: string) {
  try {
    // FRED API allows unauthenticated access for basic queries
    const response = await fetch(
      `https://api.stlouisfed.org/fred/series/observations?series_id=${seriesId}&api_key=demo&file_type=json&limit=2&sort_order=desc`,
      { next: { revalidate: 3600 } } // Cache for 1 hour
    );

    if (!response.ok) {
      // Fallback to mock data if API fails
      return null;
    }

    const data = await response.json();
    return data.observations || null;
  } catch (error) {
    console.error(`Error fetching FRED data for ${seriesId}:`, error);
    return null;
  }
}

// Mock data for demonstration (real implementation would use FRED API with key)
function generateMockPolicySignals(): PolicySignal[] {
  return [
    {
      country: 'US',
      indicator: 'Federal Reserve Rate',
      value: 5.33,
      change: 0.0,
      trend: 'stable',
      impact: 'neutral',
      lastUpdated: new Date().toISOString(),
    },
    {
      country: 'US',
      indicator: 'Inflation Rate (YoY)',
      value: 3.1,
      change: -0.3,
      trend: 'falling',
      impact: 'positive',
      lastUpdated: new Date().toISOString(),
    },
    {
      country: 'US',
      indicator: 'Unemployment Rate',
      value: 3.8,
      change: 0.1,
      trend: 'rising',
      impact: 'negative',
      lastUpdated: new Date().toISOString(),
    },
    {
      country: 'China',
      indicator: 'GDP Growth Rate',
      value: 5.2,
      change: -0.4,
      trend: 'falling',
      impact: 'negative',
      lastUpdated: new Date().toISOString(),
    },
    {
      country: 'Europe',
      indicator: 'ECB Interest Rate',
      value: 4.0,
      change: -0.25,
      trend: 'falling',
      impact: 'positive',
      lastUpdated: new Date().toISOString(),
    },
    {
      country: 'Japan',
      indicator: 'BOJ Policy Rate',
      value: 0.1,
      change: 0.1,
      trend: 'rising',
      impact: 'neutral',
      lastUpdated: new Date().toISOString(),
    },
    {
      country: 'UK',
      indicator: 'BOE Base Rate',
      value: 5.25,
      change: 0.0,
      trend: 'stable',
      impact: 'neutral',
      lastUpdated: new Date().toISOString(),
    },
  ];
}

export async function GET() {
  try {
    // In production, we'd fetch real data from FRED, IMF, etc.
    // For now, using mock data to demonstrate the concept
    const signals = generateMockPolicySignals();

    return NextResponse.json({
      signals,
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error in policy-signals API:', error);
    return NextResponse.json(
      { error: 'Failed to fetch policy data' },
      { status: 500 }
    );
  }
}

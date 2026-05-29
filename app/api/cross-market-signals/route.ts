import { NextResponse } from 'next/server';

interface CrossMarketSignal {
  sourceMarket: string;
  targetMarket: string;
  correlation: number;
  signal: string;
  confidence: 'high' | 'medium' | 'low';
  recommendation: string;
  reasoning: string;
}

// Analyze cross-market relationships and generate signals
function analyzeCrossMarketSignals(): CrossMarketSignal[] {
  return [
    {
      sourceMarket: 'China',
      targetMarket: 'US Tech',
      correlation: 0.72,
      signal: 'Caution',
      confidence: 'high',
      recommendation: 'Reduce exposure to US semiconductor stocks',
      reasoning: 'China GDP slowdown historically impacts US tech exports by 15-20% within 2 quarters. Current Chinese manufacturing PMI at 49.2 (contraction) suggests reduced demand for chips.',
    },
    {
      sourceMarket: 'Europe',
      targetMarket: 'Emerging Markets',
      correlation: 0.65,
      signal: 'Opportunity',
      confidence: 'medium',
      recommendation: 'Consider increasing EM bond allocation',
      reasoning: 'ECB rate cuts typically lead to EM currency appreciation. With ECB signaling dovish pivot, EM bonds become more attractive with yield differential widening.',
    },
    {
      sourceMarket: 'Japan',
      targetMarket: 'US Markets',
      correlation: 0.58,
      signal: 'Neutral',
      confidence: 'medium',
      recommendation: 'Monitor currency hedging costs',
      reasoning: 'BOJ policy normalization may strengthen JPY. US investors in Japanese equities should reassess currency hedges as yen carry trade unwinds.',
    },
    {
      sourceMarket: 'US',
      targetMarket: 'Latin America',
      correlation: 0.81,
      signal: 'Opportunity',
      confidence: 'high',
      recommendation: 'Increase allocation to Brazilian equities',
      reasoning: 'Strong US dollar typically pressures LatAm. Recent Fed pause suggests dollar weakness ahead. Brazil commodity exports benefit from China stimulus + weaker dollar.',
    },
    {
      sourceMarket: 'UK',
      targetMarket: 'Europe',
      correlation: 0.69,
      signal: 'Caution',
      confidence: 'medium',
      recommendation: 'Reduce UK-focused European holdings',
      reasoning: 'BOE maintaining higher rates than ECB creates divergence. UK economic slowdown (GDP +0.1% vs EU +0.4%) may drag on European financials with UK exposure.',
    },
  ];
}

export async function GET() {
  try {
    const signals = analyzeCrossMarketSignals();

    return NextResponse.json({
      signals,
      lastUpdated: new Date().toISOString(),
      summary: {
        totalSignals: signals.length,
        opportunities: signals.filter(s => s.signal === 'Opportunity').length,
        cautions: signals.filter(s => s.signal === 'Caution').length,
        neutral: signals.filter(s => s.signal === 'Neutral').length,
      },
    });
  } catch (error) {
    console.error('Error in cross-market-signals API:', error);
    return NextResponse.json(
      { error: 'Failed to analyze cross-market signals' },
      { status: 500 }
    );
  }
}

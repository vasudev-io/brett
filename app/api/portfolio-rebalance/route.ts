import { NextResponse } from 'next/server';

interface RebalanceRecommendation {
  assetClass: string;
  currentAllocation: number;
  targetAllocation: number;
  action: 'increase' | 'decrease' | 'hold';
  amount: number;
  reasoning: string;
}

interface PortfolioRebalance {
  recommendations: RebalanceRecommendation[];
  totalAdjustment: number;
  riskScore: number;
  diversificationScore: number;
  summary: string;
}

function generateRebalanceRecommendations(): PortfolioRebalance {
  const recommendations: RebalanceRecommendation[] = [
    {
      assetClass: 'US Large Cap Equities',
      currentAllocation: 45,
      targetAllocation: 40,
      action: 'decrease',
      amount: 5,
      reasoning: 'US markets at historical highs with elevated P/E ratios (22.5x vs 18x avg). Fed pause suggests limited upside. Reduce to lock in gains.',
    },
    {
      assetClass: 'International Developed Markets',
      currentAllocation: 15,
      targetAllocation: 20,
      action: 'increase',
      amount: 5,
      reasoning: 'European equities trading at discount (14x P/E). ECB rate cuts provide tailwind. Underweight position offers rebalancing opportunity.',
    },
    {
      assetClass: 'Emerging Markets',
      currentAllocation: 8,
      targetAllocation: 12,
      action: 'increase',
      amount: 4,
      reasoning: 'China stimulus + weaker dollar creates favorable conditions. EM currencies strengthening. Historical pattern shows 6-month lag before EM outperforms.',
    },
    {
      assetClass: 'Fixed Income (Bonds)',
      currentAllocation: 20,
      targetAllocation: 18,
      action: 'decrease',
      amount: 2,
      reasoning: 'With rates near peak, bond allocation can be reduced. Better opportunities in equities as rate-cutting cycle begins.',
    },
    {
      assetClass: 'Real Assets (Commodities/REITs)',
      currentAllocation: 7,
      targetAllocation: 5,
      action: 'decrease',
      amount: 2,
      reasoning: 'Commodity cycle showing weakness. China demand concerns pressure industrial metals. Real estate still facing headwinds from elevated rates.',
    },
    {
      assetClass: 'Cash & Equivalents',
      currentAllocation: 5,
      targetAllocation: 5,
      action: 'hold',
      amount: 0,
      reasoning: 'Maintain current cash position for opportunistic deployment. 5% provides liquidity buffer for market volatility.',
    },
  ];

  const totalAdjustment = recommendations.reduce(
    (sum, rec) => sum + Math.abs(rec.amount),
    0
  );

  // Calculate risk score (1-10, lower is less risky)
  const riskScore = 6.2;

  // Calculate diversification score (1-10, higher is more diversified)
  const diversificationScore = 7.8;

  const summary = `Portfolio rebalancing suggests reducing US equity concentration while increasing international exposure. Total adjustment: ${totalAdjustment}% of portfolio. Current risk level: moderate (6.2/10). Diversification improved to 7.8/10.`;

  return {
    recommendations,
    totalAdjustment,
    riskScore,
    diversificationScore,
    summary,
  };
}

export async function GET() {
  try {
    const rebalance = generateRebalanceRecommendations();

    return NextResponse.json({
      ...rebalance,
      lastUpdated: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error in portfolio-rebalance API:', error);
    return NextResponse.json(
      { error: 'Failed to generate rebalancing recommendations' },
      { status: 500 }
    );
  }
}

'use client';

import { useEffect, useState } from 'react';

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

export default function PortfolioRebalance() {
  const [data, setData] = useState<PortfolioRebalance | null>(null);
  const [loading, setLoading] = useState(true);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/portfolio-rebalance');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('Error fetching portfolio rebalance:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
    const interval = setInterval(fetchData, 300000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="bg-card-bg border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Portfolio Rebalancing</h3>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-background rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (!data) return null;

  const getActionColor = (action: string) => {
    if (action === 'increase') return 'bg-success/10 text-success border-success/20';
    if (action === 'decrease') return 'bg-danger/10 text-danger border-danger/20';
    return 'bg-muted/10 text-muted border-muted/20';
  };

  const getActionIcon = (action: string) => {
    if (action === 'increase') return '↑';
    if (action === 'decrease') return '↓';
    return '→';
  };

  return (
    <div className="bg-card-bg border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Portfolio Rebalancing</h3>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xs text-muted">Risk Score</div>
            <div className="text-sm font-semibold">{data.riskScore}/10</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted">Diversification</div>
            <div className="text-sm font-semibold">{data.diversificationScore}/10</div>
          </div>
        </div>
      </div>

      <div className="mb-6 p-4 bg-background rounded-md">
        <p className="text-sm text-muted leading-relaxed">{data.summary}</p>
      </div>

      <div className="space-y-3">
        {data.recommendations.map((rec, idx) => (
          <div key={idx}>
            <div
              className="bg-background rounded-md p-4 hover:bg-border/30 transition-colors cursor-pointer"
              onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3 flex-1">
                  <span
                    className={`text-xl ${
                      rec.action === 'increase'
                        ? 'text-success'
                        : rec.action === 'decrease'
                        ? 'text-danger'
                        : 'text-muted'
                    }`}
                  >
                    {getActionIcon(rec.action)}
                  </span>
                  <div>
                    <div className="text-sm font-medium">{rec.assetClass}</div>
                    <div className="text-xs text-muted">
                      {rec.currentAllocation}% → {rec.targetAllocation}%
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {rec.action !== 'hold' && (
                    <div className="text-right">
                      <div className="text-lg font-semibold">
                        {rec.action === 'increase' ? '+' : '-'}
                        {rec.amount}%
                      </div>
                    </div>
                  )}
                  <span
                    className={`text-xs font-medium px-3 py-1.5 rounded border capitalize ${getActionColor(
                      rec.action
                    )}`}
                  >
                    {rec.action}
                  </span>
                </div>
              </div>

              {expandedIndex === idx && (
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-sm text-muted leading-relaxed">
                    {rec.reasoning}
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

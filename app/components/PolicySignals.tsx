'use client';

import { useEffect, useState } from 'react';

interface PolicySignal {
  country: string;
  indicator: string;
  value: number;
  change: number;
  trend: 'rising' | 'falling' | 'stable';
  impact: 'positive' | 'negative' | 'neutral';
  lastUpdated: string;
}

export default function PolicySignals() {
  const [signals, setSignals] = useState<PolicySignal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/policy-signals');
        const data = await response.json();
        setSignals(data.signals || []);
      } catch (error) {
        console.error('Error fetching policy signals:', error);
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
      <div className="bg-card-bg border border-border rounded-lg p-6 h-full">
        <h3 className="text-lg font-semibold mb-4">Policy Indicators</h3>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-16 bg-background rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const getTrendIcon = (trend: string) => {
    if (trend === 'rising') return '↗';
    if (trend === 'falling') return '↘';
    return '→';
  };

  const getImpactColor = (impact: string) => {
    if (impact === 'positive') return 'text-success';
    if (impact === 'negative') return 'text-danger';
    return 'text-muted';
  };

  return (
    <div className="bg-card-bg border border-border rounded-lg p-6 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Policy Indicators</h3>
        <span className="text-xs text-muted">Central Banks & Gov Data</span>
      </div>

      <div className="space-y-3">
        {signals.map((signal, idx) => (
          <div
            key={idx}
            className="bg-background rounded-md p-3 hover:bg-border/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-1">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-muted uppercase">
                    {signal.country}
                  </span>
                  <span className={`text-lg ${getImpactColor(signal.impact)}`}>
                    {getTrendIcon(signal.trend)}
                  </span>
                </div>
                <div className="text-sm font-medium">{signal.indicator}</div>
              </div>
              <div className="text-right">
                <div className="text-lg font-semibold">{signal.value}%</div>
                <div
                  className={`text-xs ${
                    signal.change >= 0 ? 'text-success' : 'text-danger'
                  }`}
                >
                  {signal.change >= 0 ? '+' : ''}
                  {signal.change.toFixed(2)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

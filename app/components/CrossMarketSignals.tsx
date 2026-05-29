'use client';

import { useEffect, useState } from 'react';

interface CrossMarketSignal {
  sourceMarket: string;
  targetMarket: string;
  correlation: number;
  signal: string;
  confidence: 'high' | 'medium' | 'low';
  recommendation: string;
  reasoning: string;
}

export default function CrossMarketSignals() {
  const [signals, setSignals] = useState<CrossMarketSignal[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/cross-market-signals');
        const data = await response.json();
        setSignals(data.signals || []);
      } catch (error) {
        console.error('Error fetching cross-market signals:', error);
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
        <h3 className="text-lg font-semibold mb-4">Cross-Market Signals</h3>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 bg-background rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const getSignalColor = (signal: string) => {
    if (signal === 'Opportunity') return 'bg-success/10 text-success border-success/20';
    if (signal === 'Caution') return 'bg-warning/10 text-warning border-warning/20';
    return 'bg-muted/10 text-muted border-muted/20';
  };

  const getConfidenceDots = (confidence: string) => {
    const count = confidence === 'high' ? 3 : confidence === 'medium' ? 2 : 1;
    return (
      <div className="flex gap-1">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full ${
              i < count ? 'bg-accent' : 'bg-border'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-card-bg border border-border rounded-lg p-6 h-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Cross-Market Signals</h3>
        <span className="text-xs text-muted">AI Analysis</span>
      </div>

      <div className="space-y-3">
        {signals.slice(0, 4).map((signal, idx) => (
          <div key={idx}>
            <div
              className="bg-background rounded-md p-3 hover:bg-border/30 transition-colors cursor-pointer"
              onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2 flex-1">
                  <span className="text-sm font-medium">{signal.sourceMarket}</span>
                  <span className="text-muted">→</span>
                  <span className="text-sm font-medium">{signal.targetMarket}</span>
                </div>
                <div className="flex items-center gap-2">
                  {getConfidenceDots(signal.confidence)}
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded border ${getSignalColor(
                      signal.signal
                    )}`}
                  >
                    {signal.signal}
                  </span>
                </div>
              </div>
              <div className="text-sm text-foreground">
                {signal.recommendation}
              </div>
              {expandedIndex === idx && (
                <div className="mt-3 pt-3 border-t border-border">
                  <p className="text-xs text-muted leading-relaxed">
                    {signal.reasoning}
                  </p>
                  <div className="mt-2 text-xs text-muted">
                    Correlation: {(signal.correlation * 100).toFixed(0)}%
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';

interface MarketMover {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  market: string;
}

export default function MarketMovers() {
  const [movers, setMovers] = useState<MarketMover[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('/api/market-movers');
        const data = await response.json();
        setMovers(data.movers || []);
      } catch (error) {
        console.error('Error fetching market movers:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
    const interval = setInterval(fetchData, 300000); // Refresh every 5 minutes
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="bg-card-bg border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Global Market Movers</h3>
          <div className="h-2 w-2 rounded-full bg-muted animate-pulse" />
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-16 bg-background rounded animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  const groupedByMarket = movers.reduce((acc, mover) => {
    if (!acc[mover.market]) acc[mover.market] = [];
    acc[mover.market].push(mover);
    return acc;
  }, {} as Record<string, MarketMover[]>);

  return (
    <div className="bg-card-bg border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Global Market Movers</h3>
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
          <span className="text-sm text-muted">Live</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(groupedByMarket).map(([market, marketMovers]) => (
          <div key={market}>
            <div className="text-xs font-medium text-muted mb-3 uppercase tracking-wider">
              {market}
            </div>
            <div className="space-y-2">
              {marketMovers.slice(0, 3).map((mover) => (
                <div
                  key={mover.symbol}
                  className="bg-background rounded-md p-3 hover:bg-border/30 transition-colors"
                >
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <div className="font-medium text-sm">{mover.symbol}</div>
                      <div className="text-xs text-muted truncate max-w-[120px]">
                        {mover.name}
                      </div>
                    </div>
                    <div
                      className={`text-xs font-medium px-2 py-0.5 rounded ${
                        mover.changePercent >= 0
                          ? 'bg-success/10 text-success'
                          : 'bg-danger/10 text-danger'
                      }`}
                    >
                      {mover.changePercent >= 0 ? '+' : ''}
                      {mover.changePercent.toFixed(2)}%
                    </div>
                  </div>
                  <div className="text-lg font-semibold">
                    ${mover.price.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

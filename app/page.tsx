import MarketMovers from './components/MarketMovers';
import PolicySignals from './components/PolicySignals';
import CrossMarketSignals from './components/CrossMarketSignals';
import PortfolioRebalance from './components/PortfolioRebalance';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border bg-card-bg/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-lg">B</span>
              </div>
              <h1 className="text-xl font-semibold tracking-tight">brett</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted">Global Markets Intelligence</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Overview Stats */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-1">Market Overview</h2>
          <p className="text-muted text-sm">Real-time data from global markets</p>
        </div>

        {/* Grid Layout */}
        <div className="space-y-6">
          {/* Market Movers */}
          <section>
            <MarketMovers />
          </section>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Policy Signals */}
            <section>
              <PolicySignals />
            </section>

            {/* Cross-Market Signals */}
            <section>
              <CrossMarketSignals />
            </section>
          </div>

          {/* Portfolio Rebalancing */}
          <section>
            <PortfolioRebalance />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between text-sm text-muted">
            <p>Data from Finnhub, FRED, and other sources</p>
            <p>Updates every 5 minutes</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

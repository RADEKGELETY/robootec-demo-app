import { useEffect, useMemo, useState } from "react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: "D" },
  { id: "vibe", label: "AI Vibe", icon: "AI" },
  { id: "results", label: "Strategy Results", icon: "R" },
  { id: "audit", label: "Audit Trail", icon: "A" },
  { id: "library", label: "Strategy Library", icon: "L" },
  { id: "paper", label: "Paper Trading", icon: "P" },
  { id: "settings", label: "Settings", icon: "S" }
];

const equityData = [
  102, 104, 103, 107, 111, 109, 116, 118, 121, 119, 126, 130, 128, 134, 141,
  138, 146, 151
];

const benchmarkData = [
  100, 101, 101.5, 102, 103, 104, 104.5, 105, 106, 106.5, 107, 108, 108.5,
  109, 110, 111, 111.5, 112
];

const vibeSteps = [
  "Parsing intent",
  "Building rules",
  "Running backtest",
  "Walk-forward validation",
  "Benchmark comparison",
  "Result ready"
];

const signals = [
  {
    id: "nasdaq",
    title: "NASDAQ LONG",
    time: "09:42 CET",
    decision: "PASS",
    confidence: "78%",
    rsi: "42.8",
    macd: "+0.34",
    sentiment: "+0.62",
    volatility: "Normal",
    news: "Semiconductor strength, lower rate volatility",
    reasoning:
      "Pullback reached prior demand zone while sentiment stayed positive. Risk is capped by ATR stop and benchmark drift remains supportive."
  },
  {
    id: "gold",
    title: "GOLD WAIT",
    time: "10:05 CET",
    decision: "WATCH",
    confidence: "61%",
    rsi: "54.1",
    macd: "-0.08",
    sentiment: "+0.15",
    volatility: "Elevated",
    news: "Mixed USD headlines and CPI repricing",
    reasoning:
      "Trend is intact, but volatility expanded before confirmation. The system waits for a cleaner breakout and lower spread regime."
  },
  {
    id: "btc",
    title: "BTC SHORT",
    time: "11:18 CET",
    decision: "FAIL",
    confidence: "55%",
    rsi: "67.9",
    macd: "-0.21",
    sentiment: "-0.44",
    volatility: "High",
    news: "ETF flow slowdown and risk-off tone",
    reasoning:
      "Momentum divergence appeared, but drawdown profile exceeded this strategy risk envelope. Signal is blocked until validation improves."
  }
];

const strategies = [
  {
    name: "NASDAQ Pullback + Sentiment",
    market: "NASDAQ",
    style: "Day Trading",
    risk: "Medium",
    status: "PASS",
    return: "+20.2%",
    drawdown: "-5.8%",
    validated: "Today, 09:50"
  },
  {
    name: "Gold Trend Breakout",
    market: "GOLD",
    style: "Swing",
    risk: "Low",
    status: "WATCH",
    return: "+11.4%",
    drawdown: "-4.1%",
    validated: "Yesterday"
  },
  {
    name: "BTC Volatility Reversal",
    market: "BTC",
    style: "Scalping",
    risk: "High",
    status: "FAIL",
    return: "+8.9%",
    drawdown: "-12.7%",
    validated: "Apr 26"
  },
  {
    name: "SPY Momentum Filter",
    market: "SPY",
    style: "Swing",
    risk: "Low",
    status: "PASS",
    return: "+14.6%",
    drawdown: "-3.9%",
    validated: "Apr 25"
  }
];

const trades = [
  {
    market: "NASDAQ LONG",
    entry: "18,134.25",
    sl: "18,082.00",
    tp: "18,266.50",
    pnl: "+$420",
    status: "Open",
    source: "Pullback + Sentiment"
  },
  {
    market: "BTC SHORT",
    entry: "63,910",
    sl: "64,540",
    tp: "62,800",
    pnl: "+$180",
    status: "Monitoring",
    source: "Volatility Reversal"
  },
  {
    market: "GOLD WAIT",
    entry: "-",
    sl: "-",
    tp: "-",
    pnl: "$0",
    status: "Waiting",
    source: "Trend Breakout"
  }
];

function App() {
  const [active, setActive] = useState("dashboard");
  const title = navItems.find((item) => item.id === active)?.label;

  return (
    <div className="min-h-screen overflow-hidden bg-[#05070d] text-slate-100">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_82%_16%,rgba(124,58,237,0.18),transparent_27%)]" />
      <div className="relative flex min-h-screen">
        <Sidebar active={active} setActive={setActive} />
        <main className="min-w-0 flex-1 px-4 pb-8 pt-4 md:px-6 lg:pl-7">
          <TopBar title={title} />
          <MobileNav active={active} setActive={setActive} />
          <Screen active={active} setActive={setActive} />
        </main>
      </div>
    </div>
  );
}

function Sidebar({ active, setActive }) {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-black/40 p-5 backdrop-blur-xl lg:block">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-2xl bg-cyan-400 text-sm font-black text-slate-950 shadow-glow">
          R
        </div>
        <div>
          <div className="text-sm font-semibold tracking-[0.2em] text-cyan-200">
            ROBOOTEC.AI
          </div>
          <div className="text-xs text-slate-400">AI Vibe Trading App</div>
        </div>
      </div>
      <nav className="space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`group flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm transition ${
              active === item.id
                ? "bg-cyan-400/15 text-cyan-100 shadow-glow ring-1 ring-cyan-300/30"
                : "text-slate-400 hover:bg-white/[0.07] hover:text-slate-100"
            }`}
          >
            <span className="grid h-8 w-8 place-items-center rounded-xl border border-white/10 bg-white/5 text-[11px] font-bold">
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </nav>
      <div className="mt-8 rounded-2xl border border-cyan-300/20 bg-cyan-300/[0.08] p-4">
        <p className="text-sm font-semibold text-cyan-100">
          Nejdřív test. Až potom signál.
        </p>
        <p className="mt-2 text-xs leading-5 text-slate-400">
          Benchmark validation, full audit trail and paper trading in one
          decision workflow.
        </p>
      </div>
    </aside>
  );
}

function MobileNav({ active, setActive }) {
  return (
    <nav className="mb-5 flex gap-2 overflow-x-auto pb-1 lg:hidden">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActive(item.id)}
          className={`shrink-0 rounded-2xl border px-4 py-2 text-sm font-semibold transition ${
            active === item.id
              ? "border-cyan-300/35 bg-cyan-300/15 text-cyan-100"
              : "border-white/10 bg-white/5 text-slate-300"
          }`}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}

function TopBar({ title }) {
  return (
    <header className="mb-5 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/[0.045] px-4 py-4 backdrop-blur-xl md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/80">
          Data-driven decision workflow
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
          {title}
        </h1>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
        <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-3 py-2 text-emerald-200">
          System healthy
        </span>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2">
          Live mock data
        </span>
      </div>
    </header>
  );
}

function Screen({ active, setActive }) {
  if (active === "dashboard") return <Dashboard setActive={setActive} />;
  if (active === "vibe") return <AIVibe setActive={setActive} />;
  if (active === "results") return <StrategyResults />;
  if (active === "audit") return <AuditTrail />;
  if (active === "library") return <StrategyLibrary />;
  if (active === "paper") return <PaperTrading />;
  return <Settings />;
}

function Dashboard({ setActive }) {
  const stats = [
    ["Portfolio Equity", "$128,420", "+4.8% MTD"],
    ["Active Strategies", "12", "8 pass / 3 watch"],
    ["Today PnL", "+$1,284", "+1.02%"],
    ["Win Rate", "51.6%", "last 120 trades"],
    ["Max Drawdown", "-5.8%", "strategy weighted"],
    ["Benchmark vs SPY", "+12.8%", "net spread"]
  ];

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <section className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map(([label, value, meta]) => (
            <MetricCard key={label} label={label} value={value} meta={meta} />
          ))}
        </div>
        <Panel>
          <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-lg font-semibold">Portfolio Equity</h2>
              <p className="text-sm text-slate-400">
                Equity curve with benchmark line for SPY validation.
              </p>
            </div>
            <button
              onClick={() => setActive("vibe")}
              className="rounded-2xl bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-200"
            >
              Create strategy
            </button>
          </div>
          <LineChart primary={equityData} secondary={benchmarkData} />
        </Panel>
      </section>
      <RightSignalPanel />
    </div>
  );
}

function AIVibe({ setActive }) {
  const [running, setRunning] = useState(false);
  const [step, setStep] = useState(0);
  const [market, setMarket] = useState("NASDAQ");
  const [style, setStyle] = useState("Day Trading");
  const [risk, setRisk] = useState("Medium");
  const [timeframe, setTimeframe] = useState("15m");

  useEffect(() => {
    if (!running) return undefined;
    setStep(0);
    const timer = setInterval(() => {
      setStep((current) => {
        if (current >= vibeSteps.length - 1) {
          clearInterval(timer);
          return current;
        }
        return current + 1;
      });
    }, 700);
    return () => clearInterval(timer);
  }, [running]);

  const ready = running && step === vibeSteps.length - 1;

  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <Panel className="min-h-[650px]">
        <div className="max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200">
            No-code strategy creation
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl">
            AI Vibe Trading
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-300">
            Popište, co chcete obchodovat. AI navrhne strategii, systém ji
            otestuje a ukáže výsledek.
          </p>
        </div>
        <div className="mt-8 rounded-2xl border border-white/10 bg-black/30 p-4 shadow-violetGlow">
          <textarea
            className="h-36 w-full resize-none bg-transparent text-lg leading-8 text-slate-100 outline-none placeholder:text-slate-500"
            defaultValue=""
            placeholder="Chci strategii pro Nasdaq, která obchoduje pullbacky, hlídá sentiment a neriskuje víc než 1 % na obchod."
          />
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <Segment label="Market" value={market} setValue={setMarket} items={["NASDAQ", "GOLD", "BTC", "SPY"]} />
          <Segment label="Style" value={style} setValue={setStyle} items={["Scalping", "Day Trading", "Swing"]} />
          <Segment label="Risk" value={risk} setValue={setRisk} items={["Low", "Medium", "High"]} />
          <Segment label="Timeframe" value={timeframe} setValue={setTimeframe} items={["5m", "15m", "1h", "1D"]} />
        </div>
        <button
          onClick={() => setRunning(true)}
          className="mt-6 rounded-2xl bg-cyan-300 px-6 py-4 text-sm font-bold text-slate-950 shadow-glow transition hover:bg-cyan-200"
        >
          Vytvořit a otestovat strategii
        </button>
        {ready && (
          <button
            onClick={() => setActive("results")}
            className="ml-3 mt-6 rounded-2xl border border-white/[0.15] bg-white/[0.08] px-6 py-4 text-sm font-bold text-white transition hover:bg-white/[0.12]"
          >
            Open result
          </button>
        )}
        <ProgressSteps running={running} step={step} />
      </Panel>
      <Panel>
        <h3 className="text-lg font-semibold">AI guardrails</h3>
        <div className="mt-4 space-y-3">
          {[
            "Nejdřív test. Až potom signál.",
            "Benchmark validation",
            "Full audit trail",
            "Paper trading before live capital"
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-medium text-slate-100">{item}</p>
              <p className="mt-1 text-xs leading-5 text-slate-400">
                Strategy logic is checked against risk limits, benchmark drift
                and validation status.
              </p>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}

function StrategyResults() {
  const metrics = [
    ["Return", "+20.2 %"],
    ["Win Rate", "51.6 %"],
    ["Max Drawdown", "-5.8 %"],
    ["Profit Factor", "1.42"],
    ["Sharpe", "1.18"],
    ["Benchmark", "SPY +7.4 %"]
  ];

  return (
    <div className="space-y-5">
      <Panel>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-200">
              Strategy result
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-white">
              NASDAQ Pullback + Sentiment Strategy
            </h2>
          </div>
          <StatusPill status="PASS" />
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
          {metrics.map(([label, value]) => (
            <MetricCard key={label} label={label} value={value} meta="validated" />
          ))}
        </div>
      </Panel>
      <Panel>
        <LineChart primary={equityData} secondary={benchmarkData} />
      </Panel>
      <div className="grid gap-5 lg:grid-cols-4">
        {[
          ["Entry rules", "RSI pullback below 45, price above 50 EMA, sentiment score above +0.35."],
          ["Exit rules", "ATR target, trailing stop after 1.1R, exit on sentiment reversal."],
          ["Risk management", "Max 1% risk per trade, no trade after daily limit, volatility filter active."],
          ["AI explanation", "The strategy favors controlled pullbacks during positive market tone and rejects late entries."]
        ].map(([title, body]) => (
          <Panel key={title}>
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-400">{body}</p>
          </Panel>
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        {["Save strategy", "Run paper trading", "Improve with AI"].map((label) => (
          <button
            key={label}
            className="rounded-2xl border border-white/10 bg-white/[0.08] px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

function AuditTrail() {
  const [selected, setSelected] = useState(signals[0]);

  return (
    <div className="grid gap-5 xl:grid-cols-[420px_1fr]">
      <Panel>
        <h2 className="text-3xl font-semibold">Audit Trail</h2>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Každý signál má dohledatelný důvod, data i AI reasoning.
        </p>
        <div className="mt-6 space-y-3">
          {signals.map((signal) => (
            <button
              key={signal.id}
              onClick={() => setSelected(signal)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                selected.id === signal.id
                  ? "border-cyan-300/40 bg-cyan-300/10"
                  : "border-white/10 bg-white/5 hover:bg-white/[0.08]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold">{signal.title}</span>
                <StatusPill status={signal.decision} />
              </div>
              <p className="mt-2 text-xs text-slate-400">{signal.time}</p>
            </button>
          ))}
        </div>
      </Panel>
      <Panel>
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-semibold text-white">{selected.title}</h3>
            <p className="mt-1 text-sm text-slate-400">Timestamp {selected.time}</p>
          </div>
          <StatusPill status={selected.decision} />
        </div>
        <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          <DataPoint label="Market data snapshot" value="Bid/ask stable, volume +18%" />
          <DataPoint label="RSI" value={selected.rsi} />
          <DataPoint label="MACD" value={selected.macd} />
          <DataPoint label="Sentiment score" value={selected.sentiment} />
          <DataPoint label="Volatility regime" value={selected.volatility} />
          <DataPoint label="Confidence score" value={selected.confidence} />
        </div>
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          <TextBlock title="News context" body={selected.news} />
          <TextBlock title="AI reasoning" body={selected.reasoning} />
        </div>
        <div className="mt-5 rounded-2xl border border-white/10 bg-black/30 p-4">
          <p className="text-sm text-slate-400">Final decision</p>
          <p className="mt-2 text-xl font-semibold text-white">{selected.decision}</p>
        </div>
      </Panel>
    </div>
  );
}

function StrategyLibrary() {
  const [filter, setFilter] = useState("All");
  const visible = useMemo(
    () => strategies.filter((item) => filter === "All" || item.status === filter),
    [filter]
  );

  return (
    <div className="space-y-5">
      <Panel>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-semibold">Strategy Library</h2>
            <p className="mt-2 text-sm text-slate-400">
              Reusable validated strategy templates for AI Vibe Trading.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Market", "Risk", "Status", "Timeframe"].map((label) => (
              <button key={label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          {["All", "PASS", "WATCH", "FAIL"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={`rounded-2xl px-4 py-2 text-sm font-semibold ${
                filter === item ? "bg-cyan-300 text-slate-950" : "bg-white/[0.07] text-slate-300"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </Panel>
      <div className="grid gap-4 lg:grid-cols-2">
        {visible.map((strategy) => (
          <Panel key={strategy.name}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold">{strategy.name}</h3>
                <p className="mt-2 text-sm text-slate-400">
                  {strategy.market} / {strategy.style} / {strategy.risk} risk
                </p>
              </div>
              <StatusPill status={strategy.status} />
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3">
              <DataPoint label="Return" value={strategy.return} />
              <DataPoint label="Max DD" value={strategy.drawdown} />
              <DataPoint label="Last validated" value={strategy.validated} />
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}

function PaperTrading() {
  return (
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      <Panel>
        <h2 className="text-3xl font-semibold">Paper Trading</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
          Paper trading režim slouží k testování strategií bez reálného
          kapitálu.
        </p>
        <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="bg-white/[0.07] text-xs uppercase tracking-[0.18em] text-slate-400">
              <tr>
                {["Trade", "Entry", "SL", "TP", "Current PnL", "Status", "Strategy source"].map((head) => (
                  <th key={head} className="px-4 py-4 font-medium">{head}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {trades.map((trade) => (
                <tr key={trade.market} className="border-t border-white/10 bg-black/20">
                  <td className="px-4 py-4 font-semibold text-white">{trade.market}</td>
                  <td className="px-4 py-4 text-slate-300">{trade.entry}</td>
                  <td className="px-4 py-4 text-slate-300">{trade.sl}</td>
                  <td className="px-4 py-4 text-slate-300">{trade.tp}</td>
                  <td className="px-4 py-4 text-emerald-200">{trade.pnl}</td>
                  <td className="px-4 py-4 text-slate-300">{trade.status}</td>
                  <td className="px-4 py-4 text-slate-300">{trade.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <Panel>
        <h3 className="text-lg font-semibold">System limits</h3>
        <div className="mt-4 space-y-3">
          <DataPoint label="Risk exposure" value="2.1%" />
          <DataPoint label="Open trades" value="2" />
          <DataPoint label="Daily limit" value="4.0%" />
          <DataPoint label="System health" value="Healthy" />
        </div>
      </Panel>
    </div>
  );
}

function Settings() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {[
        ["Broker connection", "Read-only placeholder for Alpaca, IBKR or future broker integrations."],
        ["Risk profile", "Default risk per trade, daily loss limits and volatility filters."],
        ["Notification preferences", "Signal alerts, validation updates and audit export delivery."],
        ["AI model preferences", "Reasoning mode, explanation depth and strategy generation profile."],
        ["Audit export", "Downloadable decision logs for investor and compliance review."]
      ].map(([title, body]) => (
        <Panel key={title}>
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{body}</p>
            </div>
            <div className="h-6 w-11 rounded-full bg-cyan-300/30 p-1">
              <div className="h-4 w-4 rounded-full bg-cyan-200" />
            </div>
          </div>
        </Panel>
      ))}
    </div>
  );
}

function RightSignalPanel() {
  return (
    <Panel>
      <h3 className="text-lg font-semibold">Latest AI signals</h3>
      <div className="mt-4 space-y-3">
        {signals.map((signal) => (
          <div key={signal.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-semibold">{signal.title}</span>
              <StatusPill status={signal.decision} />
            </div>
            <p className="mt-2 text-xs text-slate-400">{signal.news}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-2xl border border-violet-300/20 bg-violet-300/[0.08] p-4">
        <p className="text-sm font-semibold text-violet-100">Sentiment alert</p>
        <p className="mt-2 text-xs leading-5 text-slate-400">
          NASDAQ news tone improved while volatility stayed inside the strategy
          envelope.
        </p>
      </div>
    </Panel>
  );
}

function ProgressSteps({ running, step }) {
  if (!running) return null;
  return (
    <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {vibeSteps.map((label, index) => (
        <div
          key={label}
          className={`rounded-2xl border p-4 transition ${
            index <= step
              ? "border-cyan-300/35 bg-cyan-300/10 text-cyan-100"
              : "border-white/10 bg-white/5 text-slate-500"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className={`h-2.5 w-2.5 rounded-full ${index <= step ? "bg-cyan-300" : "bg-slate-700"}`} />
            <span className="text-sm font-semibold">{label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function Segment({ label, value, setValue, items }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
      <p className="mb-2 text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <button
            key={item}
            onClick={() => setValue(item)}
            className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
              value === item ? "bg-cyan-300 text-slate-950" : "bg-black/25 text-slate-300 hover:bg-white/10"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

function LineChart({ primary, secondary }) {
  const width = 900;
  const height = 300;
  const toPath = (data) => {
    const min = Math.min(...primary, ...secondary) - 4;
    const max = Math.max(...primary, ...secondary) + 4;
    return data
      .map((point, index) => {
        const x = (index / (data.length - 1)) * width;
        const y = height - ((point - min) / (max - min)) * height;
        return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(" ");
  };

  return (
    <div className="relative h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-[#070b13] p-4">
      <div className="absolute left-5 top-4 z-10 flex gap-4 text-xs text-slate-400">
        <span><i className="mr-2 inline-block h-2 w-5 rounded-full bg-cyan-300" />Strategy</span>
        <span><i className="mr-2 inline-block h-2 w-5 rounded-full bg-violet-300" />Benchmark</span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="mt-6 h-full w-full overflow-visible">
        {[0, 1, 2, 3, 4].map((line) => (
          <line
            key={line}
            x1="0"
            x2={width}
            y1={(line / 4) * height}
            y2={(line / 4) * height}
            stroke="rgba(255,255,255,0.07)"
          />
        ))}
        <path d={toPath(secondary)} fill="none" stroke="rgba(196,181,253,0.78)" strokeWidth="4" />
        <path d={toPath(primary)} fill="none" stroke="rgba(103,232,249,0.95)" strokeWidth="5" />
      </svg>
    </div>
  );
}

function MetricCard({ label, value, meta }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4 backdrop-blur-xl">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
      <p className="mt-3 text-2xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-sm text-cyan-100/80">{meta}</p>
    </div>
  );
}

function Panel({ children, className = "" }) {
  return (
    <section className={`rounded-2xl border border-white/10 bg-white/[0.055] p-5 shadow-glow backdrop-blur-xl ${className}`}>
      {children}
    </section>
  );
}

function StatusPill({ status }) {
  const styles = {
    PASS: "border-emerald-300/30 bg-emerald-300/10 text-emerald-200",
    WATCH: "border-amber-300/30 bg-amber-300/10 text-amber-200",
    FAIL: "border-rose-300/30 bg-rose-300/10 text-rose-200"
  };
  return (
    <span className={`rounded-full border px-3 py-1 text-xs font-bold ${styles[status] || styles.WATCH}`}>
      {status}
    </span>
  );
}

function DataPoint({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
      <p className="text-xs uppercase tracking-[0.16em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}

function TextBlock({ title, body }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <h4 className="font-semibold text-white">{title}</h4>
      <p className="mt-2 text-sm leading-6 text-slate-400">{body}</p>
    </div>
  );
}

export default App;

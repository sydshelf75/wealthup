import ScoreGauge from "@/components/ScoreGauge";

// ─── Score bar ────────────────────────────────────────────────────────────────
function ScoreBar({ label, score, max }: { label: string; score: number; max: number }) {
  const pct = (score / max) * 100;
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-baseline">
        <span className="text-[10.5px] text-gray-500">{label}</span>
        <span className="text-[10.5px] font-semibold text-gray-600">
          {score}&thinsp;/&thinsp;{max}
        </span>
      </div>
      <div className="relative h-1.5 rounded-full overflow-hidden bg-gray-200">
        <div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            width: `${pct}%`,
            background: "linear-gradient(to right,#EF4444,#F97316,#EAB308,#22C55E)",
          }}
        />
      </div>
    </div>
  );
}

// ─── Financial independence age ───────────────────────────────────────────────
function FinancialAge() {
  return (
    <div>
      <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-3">
        Financial independence age
      </p>
      <div className="flex items-center gap-2">
        <div className="text-center min-w-[72px]">
          <p className="text-[10px] text-gray-400 mb-0.5">Current Trajectory</p>
          <p className="text-3xl font-extrabold text-gray-800 leading-none">65</p>
          <p className="text-[9.5px] text-gray-400 mt-1 leading-tight">
            Based on current savings you have
          </p>
        </div>

        <div className="flex flex-col items-center gap-1 flex-1 min-w-0">
          <span className="bg-green-100 text-green-700 text-[9.5px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
            − 27 years sooner!
          </span>
          <div className="flex items-center w-full gap-0.5">
            <div className="flex-1 h-px bg-orange-300" />
            <svg className="w-3.5 h-3.5 text-orange-400 shrink-0" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <polyline points="13 17 18 12 13 7" />
              <polyline points="6 17 11 12 6 7" />
            </svg>
          </div>
        </div>

        <div className="text-center min-w-[72px]">
          <p className="text-[10px] text-teal-500 mb-0.5">Your Potential</p>
          <p className="text-3xl font-extrabold text-teal-500 leading-none">38</p>
          <p className="text-[9.5px] text-gray-400 mt-1 leading-tight">
            By following our personalized roadmap
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── Score breakdown ──────────────────────────────────────────────────────────
function ScoreBreakdown() {
  const items = [
    { label: "Emergency Funds", score: 0,  max: 20 },
    { label: "Liquidity",        score: 11, max: 20 },
    { label: "Investments",      score: 20, max: 20 },
    { label: "Health Insurance", score: 20, max: 20 },
    { label: "Life Insurance",   score: 7,  max: 20 },
    { label: "Savings",          score: 6,  max: 20 },
  ];
  return (
    <div>
      <p className="text-[11px] font-semibold text-gray-700 mb-3">Your score breakdown</p>
      <div className="grid grid-cols-3 gap-x-5 gap-y-3">
        {items.map((item) => <ScoreBar key={item.label} {...item} />)}
      </div>
    </div>
  );
}

// ─── Fund chip ────────────────────────────────────────────────────────────────
function FundChip({ initials, name, sub, color }: {
  initials: string; name: string; sub: string; color: string;
}) {
  return (
    <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-lg px-2.5 py-2 flex-1">
      <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-white text-[10px] font-bold shrink-0 ${color}`}>
        {initials}
      </div>
      <div className="overflow-hidden">
        <p className="text-[10px] font-bold text-gray-800 truncate">{name}</p>
        <p className="text-[9px] text-gray-400 truncate">{sub}</p>
      </div>
    </div>
  );
}

// ─── Step 1 card (active) ─────────────────────────────────────────────────────
function Step1Card() {
  const amounts = ["₹500", "₹1,000", "₹5,000", "₹6,000"];
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col gap-2.5">
      <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
        <span className="text-[9.5px] font-bold text-gray-400 uppercase tracking-widest">
          Step 1 &nbsp;·&nbsp; Critical
        </span>
      </div>

      <h3 className="text-sm font-extrabold text-gray-900 leading-snug">
        Build your safety net (Emergency fund)
      </h3>

      <p className="text-[10.5px] text-gray-400 leading-relaxed">
        Ankit, avoid a potential 2-year setback. Build your emergency fund to be
        risk-free within the next 6 months.
      </p>

      <p className="text-[10.5px] text-gray-500">
        I can commit to saving{" "}
        <span className="font-bold text-gray-800">₹500</span> monthly
      </p>

      <div className="flex flex-wrap gap-1.5">
        {amounts.map((a, i) => (
          <button key={a}
            className={`text-[10px] px-2.5 py-1 rounded-full font-semibold transition-colors ${
              i === 0
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}>
            {a}
          </button>
        ))}
        <input
          type="text"
          placeholder="₹ Enter amount"
          className="text-[10px] px-2.5 py-1 rounded-full bg-gray-100 text-gray-500 outline-none w-24 placeholder:text-gray-400"
        />
      </div>

      <div>
        <p className="text-[9.5px] font-semibold text-gray-400 uppercase tracking-wide mb-1.5">
          Recommended Funds (Top performers)
        </p>
        <div className="flex gap-2">
          <FundChip initials="H" name="HDFC Mid-Cap Fund" sub="HDFC MF" color="bg-red-600" />
          <FundChip initials="B" name="Bandhan Small Ca..." sub="Small Cap" color="bg-orange-400" />
        </div>
      </div>

      <button className="w-full bg-gray-900 text-white text-[11px] font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors mt-auto">
        Start Investing Today
        <span className="bg-green-500 text-white text-[9.5px] font-bold px-1.5 py-0.5 rounded-full">
          +20 pts
        </span>
      </button>

      <p className="text-center text-[10px] text-teal-600 font-semibold">
        ⚡ Express setup: Complete in under 3 minutes
      </p>
    </div>
  );
}

// ─── Locked step card ─────────────────────────────────────────────────────────
function LockedCard({
  step, title, description, btnLabel, pts, btnClass,
}: {
  step: number; title: string; description: string;
  btnLabel: string; pts: number; btnClass: string;
}) {
  return (
    <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex flex-col gap-2.5 opacity-75">
      <p className="text-[9.5px] font-bold text-gray-400 uppercase tracking-widest">
        Step {step}
      </p>
      <h3 className="text-sm font-extrabold text-gray-600 leading-snug">{title}</h3>
      <p className="text-[10.5px] text-gray-400 leading-relaxed flex-1">{description}</p>

      <button disabled
        className={`w-full text-[11px] font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 cursor-not-allowed mt-auto ${btnClass}`}>
        {btnLabel}
        <span className="text-[9.5px] font-bold px-1.5 py-0.5 rounded-full bg-white/40">
          +{pts} pts
        </span>
      </button>

      <div className="flex items-center justify-center gap-1">
        <svg className="w-3 h-3 text-gray-400 shrink-0" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
        <p className="text-[10px] text-gray-400">Complete step 1 (critical) to unlock</p>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#EBF0FA]">
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-4">

        <header className="text-center pb-2">
          <span className="text-xl font-light tracking-widest text-teal-600">
            wealth<span className="font-semibold">up</span>
          </span>
        </header>

        {/* Greeting + Verified badge */}
        <div className="flex justify-between items-start gap-4">
          <div>
            <h1 className="text-lg font-semibold text-gray-900">
              Good Morning,&nbsp;<strong className="font-extrabold">Ankit!</strong>
            </h1>
            <p className="text-sm text-gray-500 mt-0.5">
              At <strong className="text-gray-700">28</strong>, your income is strong,
              but your wealth efficiency is lagging.
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-green-500 text-white text-xs font-semibold px-3 py-1.5 rounded-full whitespace-nowrap shrink-0">
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Verified Analysis
          </div>
        </div>

        {/* Score card */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex gap-6">
            <div className="w-56 shrink-0 flex flex-col items-center">
              <ScoreGauge score={43} />
              <p className="text-[11px] text-gray-400 mt-1">Better than 46% of peers</p>
            </div>

            <div className="w-px bg-gray-100 self-stretch" />

            <div className="flex-1 flex flex-col gap-4 min-w-0">
              <FinancialAge />
              <div className="h-px bg-gray-100" />
              <ScoreBreakdown />
            </div>
          </div>
        </div>

        {/* Roadmap card */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-5">
            Your personalized roadmap to{" "}
            <span className="font-extrabold text-gray-900">70+ WealthUp score</span>
          </h2>

          <div className="grid grid-cols-3 gap-4">
            <Step1Card />
            <LockedCard
              step={2}
              title="Optimize investments"
              description="Invest regularly to build long-term wealth. Explore diversified mutual funds and asset allocation strategies tailored to your risk profile."
              btnLabel="Begin Investing"
              pts={12}
              btnClass="bg-gray-200 text-gray-500"
            />
            <LockedCard
              step={3}
              title="Maximize growth"
              description="Accelerate your financial future by reviewing advanced growth options, retirement planning, and tax-efficient investment vehicles."
              btnLabel="Analyse your Mutual Funds"
              pts={8}
              btnClass="bg-purple-100 text-purple-400"
            />
          </div>
        </div>

      </div>
    </div>
  );
}

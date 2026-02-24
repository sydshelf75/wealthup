interface Props {
  score: number;
  maxScore?: number;
}

export default function ScoreGauge({ score, maxScore = 100 }: Props) {
  const cx = 110, cy = 100, r = 78;
  const toRad = (d: number) => (d * Math.PI) / 180;

  const pt = (a: number) => ({
    x: +(cx + r * Math.cos(toRad(a))).toFixed(2),
    y: +(cy - r * Math.sin(toRad(a))).toFixed(2),
  });

  const START = 210, SWEEP = 240;
  const s = pt(START);                          // bottom-left
  const e = pt(START - SWEEP);                  // bottom-right
  const t = Math.min(Math.max(score / maxScore, 0), 1);
  const sp = pt(START - t * SWEEP);             // score position
  const la = t * SWEEP > 180 ? 1 : 0;

  // tick marks at every 10% along the arc
  const ticks = Array.from({ length: 11 }, (_, i) => {
    const tp = pt(START - (i / 10) * SWEEP);
    const ip = { x: +(cx + (r - 10) * Math.cos(toRad(START - (i / 10) * SWEEP))).toFixed(2), y: +(cy - (r - 10) * Math.sin(toRad(START - (i / 10) * SWEEP))).toFixed(2) };
    return { outer: tp, inner: ip };
  });

  return (
    <div className="relative flex flex-col items-center">
      {/* Tooltip */}
      <div className="absolute top-1 right-0 bg-white rounded-xl shadow border border-gray-100 p-2 text-[10.5px] leading-snug max-w-[118px] z-10 text-center">
        <span className="text-gray-400">You need </span>
        <span className="font-bold text-green-600">+27 points</span>
        <span className="text-gray-400"> to reach a </span>
        <span className="font-bold text-green-600">good</span>
        <span className="text-gray-400"> score of </span>
        <span className="font-bold text-gray-700">70</span>
      </div>

      <svg viewBox="0 0 220 155" className="w-full max-w-[256px]">
        <defs>
          {/* gradient direction: start-point → end-point (left→right across arc) */}
          <linearGradient id="gGrad" gradientUnits="userSpaceOnUse"
            x1={s.x} y1={s.y} x2={e.x} y2={e.y}>
            <stop offset="0%"   stopColor="#EF4444" />
            <stop offset="40%"  stopColor="#F97316" />
            <stop offset="72%"  stopColor="#EAB308" />
            <stop offset="100%" stopColor="#22C55E" />
          </linearGradient>
        </defs>

        {/* background track */}
        <path
          d={`M ${s.x} ${s.y} A ${r} ${r} 0 1 1 ${e.x} ${e.y}`}
          fill="none" stroke="#E5E7EB" strokeWidth="13" strokeLinecap="round"
        />

        {/* tick marks */}
        {ticks.map((tk, i) => (
          <line key={i}
            x1={tk.inner.x} y1={tk.inner.y}
            x2={tk.outer.x} y2={tk.outer.y}
            stroke="#D1D5DB" strokeWidth="1.5"
          />
        ))}

        {/* score arc */}
        {t > 0 && (
          <path
            d={`M ${s.x} ${s.y} A ${r} ${r} 0 ${la} 1 ${sp.x} ${sp.y}`}
            fill="none" stroke="url(#gGrad)" strokeWidth="13" strokeLinecap="round"
          />
        )}

        {/* indicator dot */}
        <circle cx={sp.x} cy={sp.y} r={7} fill="white" stroke="#F97316" strokeWidth="2.5" />

        {/* score number */}
        <text x={cx} y={cy + 8} textAnchor="middle"
          fontSize="36" fontWeight="800" fill="#F97316" fontFamily="inherit">
          {score}
        </text>
      </svg>

      <p className="text-sm font-medium text-gray-600 -mt-2">Current WealthUp Score</p>
    </div>
  );
}

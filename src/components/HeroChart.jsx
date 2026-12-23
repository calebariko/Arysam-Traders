
const CLOSES = [112, 130, 114, 92, 104, 80, 70, 88, 108, 126, 146, 132, 158, 166, 142, 120, 134, 110, 96, 114];
const WICKS = [9, 15, 7, 12, 17, 8, 14, 10, 16, 11];
const FIRST_OPEN = 124;
const OFFSET = 70; // centres the candles in the 360-unit tall viewBox
const AVERAGE_OVER = 4;

const candles = CLOSES.map((close, index) => {
  const open = index === 0 ? FIRST_OPEN : CLOSES[index - 1];
  const top = Math.min(open, close) + OFFSET;
  const bottom = Math.max(open, close) + OFFSET;

  return {
    x: 14 + index * 25.8,
    top,
    height: Math.max(bottom - top, 4),
    middle: (top + bottom) / 2,
    high: top - WICKS[index % WICKS.length],
    low: bottom + WICKS[(index + 3) % WICKS.length],
    direction: close < open ? "up" : "down", // SVG y grows downwards
  };
});

const trendPoints = candles
  .map(({ x }, index) => {
    const recent = candles.slice(Math.max(0, index - AVERAGE_OVER + 1), index + 1);
    const average = recent.reduce((sum, candle) => sum + candle.middle, 0) / recent.length;
    return `${x.toFixed(1)},${average.toFixed(1)}`;
  })
  .join(" ");

function HeroChart() {
  return (
     <svg
      className="hero__chart"
      viewBox="0 0 520 360"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {[100, 160, 220, 280].map((y) => (
        <line key={y} className="hero__gridline" x1="0" x2="520" y1={y} y2={y} />
      ))}

      {candles.map((candle, index) => (
        <g
          key={candle.x}
          className={`hero__candle hero__candle--${candle.direction}`}
          style={{ "--i": index }}
        >
          <line x1={candle.x} x2={candle.x} y1={candle.high} y2={candle.low} />
          <rect x={candle.x - 7} y={candle.top} width="14" height={candle.height} rx="2" />
        </g>
      ))}

      <polyline className="hero__trend" points={trendPoints} pathLength="1" />
    </svg>
  )
}

export default HeroChart
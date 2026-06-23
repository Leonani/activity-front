export function ProgressBar({ value, max = 100, color, showLabel = false, size = 'md', glowIntensity = 8 }) {
  const porcentaje = max > 0 ? Math.min(Math.round((value / max) * 100), 100) : 0;
  const barColor = color || (porcentaje >= 80 ? '#10b981' : porcentaje >= 50 ? '#eab308' : porcentaje >= 25 ? '#f97316' : '#ef4444');

  const heights = { sm: 'h-1.5', md: 'h-2', lg: 'h-3' };

  return (
    <div className="flex items-center gap-3">
      <div className={`flex-1 bg-rpg-darker rounded-full overflow-hidden ${heights[size] || heights.md}`}>
        <div
          className={`h-full rounded-full transition-all duration-300`}
          style={{ width: `${porcentaje}%`, background: barColor, boxShadow: `0 0 ${glowIntensity}px ${barColor}` }}
        />
      </div>
      {showLabel && (
        <span className={`font-bold ${size === 'lg' ? 'text-base' : 'text-sm'} min-w-[4rem] text-right`} style={{ color: barColor }}>
          {value}/{max}
        </span>
      )}
    </div>
  );
}

import { ProgressBar } from '../ui/ProgressBar';

export function PerfilHeader({ nombre, especialidad, arbolHabilidades }) {
  const totalExp = arbolHabilidades?.reduce((acc, rama) => acc + (rama.expActual || 0), 0) || 0;
  const totalMax = arbolHabilidades?.reduce((acc, rama) => acc + (rama.expMaxima || 100), 0) || 100;
  const nivel = Math.floor(totalExp / 100) + 1;

  return (
    <div className="bg-[#111827] border border-rpg-border rounded-lg p-6 mb-6 relative overflow-hidden">
      <div className="flex items-center gap-6">
        <div className="relative">
          <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-2xl font-black text-white"
               style={{ boxShadow: '0 0 20px rgba(6, 182, 212, 0.4)' }}>
            {nombre?.charAt(0).toUpperCase()}
          </div>
          <span className="absolute -top-2 -right-2 bg-[#eab308] text-[#0f172a] text-[10px] font-bold px-1.5 py-0.5 rounded"
                style={{ boxShadow: '0 0 10px rgba(234, 179, 8, 0.6)' }}>
            NIVEL {nivel}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <h1 className="text-2xl font-black tracking-wider text-rpg-text uppercase truncate">{nombre}</h1>
          {especialidad && (
            <p className="text-rpg-cyan text-sm mt-0.5 font-semibold">{especialidad}</p>
          )}
          <div className="mt-3">
            <ProgressBar value={totalExp} max={totalMax} showLabel size="lg" glowIntensity={12} />
          </div>
        </div>
      </div>
    </div>
  );
}

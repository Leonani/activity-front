export function Button({ children, variant = 'emerald', onClick, disabled, type = 'button', className = '' }) {
  const variants = {
    emerald: 'border-rpg-emerald text-rpg-emerald hover:bg-rpg-emerald/10',
    cyan: 'border-rpg-cyan text-rpg-cyan hover:bg-rpg-cyan/10',
    yellow: 'border-rpg-yellow text-rpg-yellow hover:bg-rpg-yellow/10',
    red: 'border-rpg-red text-rpg-red hover:bg-rpg-red/10',
    solid: 'bg-rpg-emerald text-white hover:bg-emerald-600',
  };

  const base = 'px-4 py-2 border rounded transition-all uppercase tracking-wider text-sm disabled:opacity-50';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant] || variants.emerald} ${className}`}
      style={variant === 'solid' ? { boxShadow: '0 0 15px rgba(16, 185, 129, 0.3)' } : {}}
    >
      {children}
    </button>
  );
}

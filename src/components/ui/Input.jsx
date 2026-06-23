export function Input({ label, type = 'text', value, onChange, placeholder, required = false, className = '' }) {
  return (
    <div>
      {label && <label className="block text-sm text-rpg-text mb-2">{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`w-full bg-rpg-darker border border-rpg-border rounded px-4 py-2.5 text-rpg-text placeholder:text-rpg-muted focus:border-rpg-emerald focus:outline-none focus:shadow-neon transition-all ${className}`}
      />
    </div>
  );
}

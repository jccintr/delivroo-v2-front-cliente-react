import Icon from './Icon.jsx';

// dense: encolhe o stepper quando o container (@container) do pai fica estreito
export default function QuantityStepper({ value, onChange, min = 0, max = 99, size = 'md', label = '', dense = false, className = '' }) {
  const box = size === 'sm' ? 'size-8' : dense ? 'size-10 @max-[340px]:size-9' : 'size-10';
  const btn = `grid ${box} place-items-center rounded-full border border-line bg-white text-ink transition active:scale-95 enabled:hover:bg-stone-50 disabled:opacity-35`;
  return (
    <div className={`inline-flex items-center ${dense ? 'gap-2 @max-[340px]:gap-1' : 'gap-2'} ${className}`.trim()} role="group" aria-label={label || 'Quantidade'}>
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= min} aria-label={`Diminuir ${label}`.trim()}>
        <Icon name="minus" className="size-4" />
      </button>
      <span className="min-w-6 text-center text-base font-semibold tabular-nums" aria-live="polite">{value}</span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={`Aumentar ${label}`.trim()}>
        <Icon name="plus" className="size-4" />
      </button>
    </div>
  );
}

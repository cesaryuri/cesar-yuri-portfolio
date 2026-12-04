import { ReactNode } from 'react';

export interface RockerOption<T extends string> {
  value: T;
  label: ReactNode;
  title?: string;
}

interface Props<T extends string> {
  ariaLabel: string;
  value: T;
  options: RockerOption<T>[];
  onChange: (next: T) => void;
}

export function RockerSwitch<T extends string>({
  ariaLabel,
  value,
  options,
  onChange,
}: Props<T>) {
  return (
    <div className="rocker-switch" role="group" aria-label={ariaLabel}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className={`rocker-btn ${value === opt.value ? 'active' : ''}`}
          aria-pressed={value === opt.value}
          onClick={() => onChange(opt.value)}
          title={opt.title}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

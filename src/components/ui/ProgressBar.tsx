interface ProgressBarProps {
  value: number
  label: string
}

/** Okuma ilerlemesini gösteren çubuk */
export function ProgressBar({ value, label }: ProgressBarProps) {
  const color = value >= 100 ? 'bg-emerald-500' : value > 0 ? 'bg-indigo-500' : 'bg-slate-300'
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      aria-label={label}
      className="h-2 w-full overflow-hidden rounded-full bg-slate-100"
    >
      <div className={`h-full rounded-full transition-all duration-500 ${color}`} style={{ width: `${value}%` }} />
    </div>
  )
}

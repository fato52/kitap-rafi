import { Star } from 'lucide-react'

interface RatingStarsProps {
  value: number
  /** Verilirse yıldızlar tıklanabilir olur (form içinde kullanım) */
  onChange?: (value: number) => void
  size?: 'sm' | 'md'
}

const STARS = [1, 2, 3, 4, 5]

/** Kitap puanını 5 yıldız üzerinden gösterir veya seçtirir */
export function RatingStars({ value, onChange, size = 'sm' }: RatingStarsProps) {
  const iconSize = size === 'sm' ? 'size-4' : 'size-7'

  if (!onChange) {
    return (
      <div className="flex items-center gap-0.5" aria-label={value ? `5 üzerinden ${value} puan` : 'Puanlanmadı'} role="img">
        {STARS.map((star) => (
          <Star
            key={star}
            aria-hidden
            className={`${iconSize} ${star <= value ? 'fill-amber-400 text-amber-400' : 'fill-transparent text-slate-300'}`}
          />
        ))}
      </div>
    )
  }

  return (
    <div className="flex items-center gap-1" role="radiogroup" aria-label="Puan">
      {STARS.map((star) => (
        <button
          key={star}
          type="button"
          role="radio"
          aria-checked={value === star}
          aria-label={`${star} yıldız`}
          // Seçili yıldıza tekrar tıklamak puanı sıfırlar
          onClick={() => onChange(value === star ? 0 : star)}
          className="rounded-md p-0.5 transition hover:scale-110 focus-visible:outline-2 focus-visible:outline-indigo-500"
        >
          <Star
            aria-hidden
            className={`${iconSize} ${star <= value ? 'fill-amber-400 text-amber-400' : 'fill-transparent text-slate-300 hover:text-amber-300'}`}
          />
        </button>
      ))}
    </div>
  )
}

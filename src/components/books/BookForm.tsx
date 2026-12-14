import { Save } from 'lucide-react'
import { useId, useRef, useState, type FormEvent } from 'react'
import type { BookFormErrors, BookFormValues, ReadingStatus } from '../../interfaces/Book'
import { COVER_CLASSES, COVER_COLORS, COVER_LABELS, GENRES, STATUS_LABELS, STATUSES } from '../../utils/constants'
import { validateBook } from '../../utils/validation'
import { RatingStars } from '../ui/RatingStars'

interface BookFormProps {
  initialValues: BookFormValues
  submitLabel: string
  onSubmit: (values: BookFormValues) => void
  onCancel: () => void
}

/** Sayı alanları boş bırakılabilsin diye form içinde metin olarak tutulur */
type FormState = Omit<BookFormValues, 'pageCount' | 'currentPage'> & {
  pageCount: string
  currentPage: string
}

const toFormState = (values: BookFormValues): FormState => ({
  ...values,
  pageCount: values.pageCount > 0 ? String(values.pageCount) : '',
  currentPage: String(values.currentPage),
})

const toNumber = (value: string, emptyValue: number) => (value.trim() === '' ? emptyValue : Number(value))

const toValues = (state: FormState): BookFormValues => ({
  ...state,
  pageCount: toNumber(state.pageCount, Number.NaN),
  currentPage: toNumber(state.currentPage, 0),
})

const FIELD_ORDER: (keyof BookFormValues)[] = ['title', 'author', 'pageCount', 'currentPage', 'rating', 'notes']

/** Kitap ekleme ve güncelleme ekranlarında ortak kullanılan form */
export function BookForm({ initialValues, submitLabel, onSubmit, onCancel }: BookFormProps) {
  const [form, setForm] = useState<FormState>(() => toFormState(initialValues))
  const [submitted, setSubmitted] = useState(false)
  // Hatalar ilk gönderme denemesinden sonra gösterilir ve yazdıkça güncellenir
  const errors: BookFormErrors = submitted ? validateBook(toValues(form)) : {}
  const formRef = useRef<HTMLFormElement>(null)
  const idPrefix = useId()
  const fieldId = (name: string) => `${idPrefix}-${name}`

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  /** Durum değişince okunan sayfa otomatik ayarlanır */
  const setStatus = (status: ReadingStatus) => {
    setForm((current) => {
      let currentPage = current.currentPage
      if (status === 'okundu' && current.pageCount) currentPage = current.pageCount
      if (status === 'okunacak') currentPage = '0'
      return { ...current, status, currentPage }
    })
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    const values = toValues(form)
    const validationErrors = validateBook(values)

    const firstInvalid = FIELD_ORDER.find((field) => validationErrors[field])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(fieldId(firstInvalid))}`)?.focus()
      return
    }
    onSubmit(values)
  }

  const errorProps = (name: keyof BookFormValues) =>
    errors[name]
      ? { 'aria-invalid': true as const, 'aria-describedby': fieldId(`${name}-error`) }
      : { 'aria-invalid': false as const }

  const renderError = (name: keyof BookFormValues) =>
    errors[name] ? (
      <p id={fieldId(`${name}-error`)} className="mt-1.5 text-sm text-rose-600">
        {errors[name]}
      </p>
    ) : null

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={fieldId('title')} className="label">
            Kitap adı <span className="text-rose-500">*</span>
          </label>
          <input
            id={fieldId('title')}
            value={form.title}
            onChange={(e) => setField('title', e.target.value)}
            className="input"
            placeholder="Örn. Kürk Mantolu Madonna"
            autoComplete="off"
            {...errorProps('title')}
          />
          {renderError('title')}
        </div>

        <div>
          <label htmlFor={fieldId('author')} className="label">
            Yazar <span className="text-rose-500">*</span>
          </label>
          <input
            id={fieldId('author')}
            value={form.author}
            onChange={(e) => setField('author', e.target.value)}
            className="input"
            placeholder="Örn. Sabahattin Ali"
            autoComplete="off"
            {...errorProps('author')}
          />
          {renderError('author')}
        </div>

        <div>
          <label htmlFor={fieldId('genre')} className="label">
            Tür
          </label>
          <select
            id={fieldId('genre')}
            value={form.genre}
            onChange={(e) => setField('genre', e.target.value as FormState['genre'])}
            className="input"
          >
            {GENRES.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="label">Okuma durumu</legend>
        <div className="grid grid-cols-3 gap-2 rounded-xl bg-slate-100 p-1">
          {STATUSES.map((status) => (
            <label
              key={status}
              className={`cursor-pointer rounded-lg px-3 py-2 text-center text-sm font-medium transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-indigo-500 ${
                form.status === status ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <input
                type="radio"
                name="status"
                value={status}
                checked={form.status === status}
                onChange={() => setStatus(status)}
                className="sr-only"
              />
              {STATUS_LABELS[status]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={fieldId('pageCount')} className="label">
            Toplam sayfa <span className="text-rose-500">*</span>
          </label>
          <input
            id={fieldId('pageCount')}
            type="number"
            inputMode="numeric"
            min={1}
            value={form.pageCount}
            onChange={(e) => setField('pageCount', e.target.value)}
            className="input"
            placeholder="Örn. 320"
            {...errorProps('pageCount')}
          />
          {renderError('pageCount')}
        </div>

        <div>
          <label htmlFor={fieldId('currentPage')} className="label">
            Okunan sayfa
          </label>
          <input
            id={fieldId('currentPage')}
            type="number"
            inputMode="numeric"
            min={0}
            value={form.currentPage}
            onChange={(e) => setField('currentPage', e.target.value)}
            className="input"
            {...errorProps('currentPage')}
          />
          {renderError('currentPage')}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <span id={fieldId('rating')} className="label">
            Puan <span className="font-normal text-slate-400">(isteğe bağlı)</span>
          </span>
          <RatingStars value={form.rating} onChange={(rating) => setField('rating', rating)} size="md" />
          {renderError('rating')}
        </div>

        <fieldset>
          <legend className="label">Kapak rengi</legend>
          <div className="flex flex-wrap gap-2">
            {COVER_COLORS.map((color) => (
              <label key={color} className="cursor-pointer" title={COVER_LABELS[color]}>
                <input
                  type="radio"
                  name="coverColor"
                  value={color}
                  checked={form.coverColor === color}
                  onChange={() => setField('coverColor', color)}
                  className="peer sr-only"
                  aria-label={COVER_LABELS[color]}
                />
                <span
                  className={`block size-8 rounded-full bg-gradient-to-br ring-offset-2 transition peer-checked:ring-2 peer-checked:ring-slate-900 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-500 ${COVER_CLASSES[color]}`}
                />
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div>
        <div className="flex items-baseline justify-between">
          <label htmlFor={fieldId('notes')} className="label">
            Notlar <span className="font-normal text-slate-400">(isteğe bağlı)</span>
          </label>
          <span className={`text-xs ${form.notes.length > 500 ? 'text-rose-600' : 'text-slate-400'}`}>
            {form.notes.length}/500
          </span>
        </div>
        <textarea
          id={fieldId('notes')}
          value={form.notes}
          onChange={(e) => setField('notes', e.target.value)}
          rows={3}
          className="input resize-y"
          placeholder="Kitapla ilgili düşüncelerin, alıntılar..."
          {...errorProps('notes')}
        />
        {renderError('notes')}
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-end">
        <button type="button" onClick={onCancel} className="btn btn-secondary">
          Vazgeç
        </button>
        <button type="submit" className="btn btn-primary">
          <Save className="size-4" aria-hidden />
          {submitLabel}
        </button>
      </div>
    </form>
  )
}

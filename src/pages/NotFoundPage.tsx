import { ArrowLeft, Compass } from 'lucide-react'
import { Link } from 'react-router'
import { EmptyState } from '../components/ui/EmptyState'

export function NotFoundPage() {
  return (
    <EmptyState icon={Compass} title="Sayfa bulunamadı (404)" description="Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.">
      <Link to="/" className="btn btn-primary">
        <ArrowLeft className="size-4" aria-hidden />
        Ana sayfaya dön
      </Link>
    </EmptyState>
  )
}

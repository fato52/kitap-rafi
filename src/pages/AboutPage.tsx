import { CircleCheck, Code, Database, Layers, Palette, Rocket } from 'lucide-react'
import { PageHeader } from '../components/layout/PageHeader'

const CRUD_ROWS = [
  { op: 'Ekle (Create)', where: '“Kitap Ekle” sayfası', how: 'Form doğrulandıktan sonra yeni kitap listeye eklenir.' },
  { op: 'Listele (Read)', where: '“Kitaplarım” sayfası', how: 'Kitaplar kart olarak listelenir; arama, filtre ve sıralama yapılabilir.' },
  { op: 'Güncelle (Update)', where: 'Kart üzerindeki “Düzenle”', how: 'Form mevcut bilgilerle açılır, değişiklikler kaydedilir.' },
  { op: 'Sil (Delete)', where: 'Kart üzerindeki “Sil”', how: 'Onay penceresinden sonra kitap kalıcı olarak silinir.' },
]

const TECH = [
  { icon: Code, title: 'React 19 + TypeScript', text: 'Bileşen tabanlı arayüz, tip güvenli veri modelleri (interfaces).' },
  { icon: Layers, title: 'React Router', text: 'Kitaplarım, Kitap Ekle, Düzenle ve Hakkında sayfaları arasında gezinme.' },
  { icon: Palette, title: 'Tailwind CSS 4', text: 'Mobil uyumlu (responsive), modern ve tutarlı tasarım.' },
  { icon: Database, title: 'LocalStorage', text: 'Veriler tarayıcıda saklanır; sayfa yenilense de kaybolmaz.' },
  { icon: Rocket, title: 'Vite + Netlify', text: 'Hızlı geliştirme ortamı ve tek tıkla canlı yayın.' },
  { icon: CircleCheck, title: 'Vitest + Testing Library', text: 'CRUD akışlarını ve yardımcı fonksiyonları doğrulayan otomatik testler.' },
]

/** Proje hakkında bilgi veren sayfa */
export function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <PageHeader
        title="Proje Hakkında"
        description="KitapRafı, Software Persona Web Geliştirme; JavaScript eğitimi kapsamında geliştirilmiş bir kişisel kitap takip uygulamasıdır."
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">CRUD işlemleri</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="py-2 pr-4 font-medium">İşlem</th>
                <th className="py-2 pr-4 font-medium">Nerede?</th>
                <th className="py-2 font-medium">Nasıl çalışır?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CRUD_ROWS.map((row) => (
                <tr key={row.op}>
                  <td className="py-3 pr-4 font-semibold text-indigo-700">{row.op}</td>
                  <td className="py-3 pr-4 text-slate-700">{row.where}</td>
                  <td className="py-3 text-slate-600">{row.how}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-slate-900">Kullanılan teknolojiler</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {TECH.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Icon className="size-5" aria-hidden />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{title}</h3>
                <p className="text-sm text-slate-600">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

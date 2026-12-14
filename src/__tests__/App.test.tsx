import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { createSampleBooks } from '../data/sampleBooks'
import { saveBooks } from '../services/bookStorage'
import { STORAGE_KEY } from '../utils/constants'
import { renderApp } from '../test/renderApp'

const bookCards = () => within(screen.getByRole('list', { name: 'Kitap listesi' })).getAllByRole('article')
const cardTitles = () => bookCards().map((card) => card.getAttribute('aria-label'))

describe('KitapRafı uygulaması', () => {
  it('ilk açılışta örnek kitapları listeler (Listeleme)', () => {
    renderApp()
    expect(screen.getByRole('heading', { name: 'Kitaplarım' })).toBeInTheDocument()
    expect(bookCards()).toHaveLength(5)
    expect(screen.getByText((_, el) => el?.tagName === 'P' && el.textContent === '5 kitap listeleniyor')).toBeInTheDocument()
  })

  it('yeni kitap ekler ve LocalStorage’a kaydeder (Ekleme)', async () => {
    const { user } = renderApp()
    await user.click(screen.getByRole('link', { name: 'Kitap Ekle' }))
    expect(screen.getByRole('heading', { name: 'Yeni Kitap Ekle' })).toBeInTheDocument()

    await user.type(screen.getByLabelText(/Kitap adı/), 'Simyacı')
    await user.type(screen.getByLabelText(/Yazar/), 'Paulo Coelho')
    await user.selectOptions(screen.getByLabelText('Tür'), 'Roman')
    await user.type(screen.getByLabelText(/Toplam sayfa/), '188')
    await user.click(screen.getByRole('radio', { name: 'Okundu' }))
    await user.click(screen.getByRole('radio', { name: '4 yıldız' }))
    await user.click(screen.getByRole('button', { name: 'Kitabı Ekle' }))

    // Ana sayfaya dönülür, yeni kitap en başta listelenir
    expect(screen.getByRole('heading', { name: 'Kitaplarım' })).toBeInTheDocument()
    expect(cardTitles()[0]).toBe('Simyacı')
    const card = screen.getByRole('article', { name: 'Simyacı' })
    expect(within(card).getByText('188 / 188 sayfa')).toBeInTheDocument()
    expect(within(card).getByRole('img', { name: '5 üzerinden 4 puan' })).toBeInTheDocument()
    expect(screen.getByText('“Simyacı” kitaplığına eklendi.')).toBeInTheDocument()

    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    expect(stored).toHaveLength(6)
    expect(stored.at(-1)).toMatchObject({ title: 'Simyacı', author: 'Paulo Coelho', currentPage: 188, status: 'okundu' })
  })

  it('eksik bilgiyle kitap eklenmesine izin vermez', async () => {
    const { user } = renderApp('/ekle')
    await user.click(screen.getByRole('button', { name: 'Kitabı Ekle' }))

    expect(screen.getByText('Kitap adı zorunludur.')).toBeInTheDocument()
    expect(screen.getByText('Yazar adı zorunludur.')).toBeInTheDocument()
    expect(screen.getByText(/Sayfa sayısı 1 veya daha büyük/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Kitap adı/)).toHaveFocus()
    expect(screen.getByLabelText(/Kitap adı/)).toHaveAttribute('aria-invalid', 'true')

    // Kullanıcı yazdıkça hata mesajı kaybolur
    await user.type(screen.getByLabelText(/Kitap adı/), 'Nutuk')
    expect(screen.queryByText('Kitap adı zorunludur.')).not.toBeInTheDocument()
  })

  it('okunan sayfa toplam sayfadan büyükse hata gösterir', async () => {
    const { user } = renderApp('/ekle')
    await user.type(screen.getByLabelText(/Kitap adı/), 'Nutuk')
    await user.type(screen.getByLabelText(/Yazar/), 'Mustafa Kemal Atatürk')
    await user.type(screen.getByLabelText(/Toplam sayfa/), '100')
    await user.clear(screen.getByLabelText('Okunan sayfa'))
    await user.type(screen.getByLabelText('Okunan sayfa'), '150')
    await user.click(screen.getByRole('button', { name: 'Kitabı Ekle' }))
    expect(screen.getByText('Okunan sayfa, toplam sayfa sayısından büyük olamaz.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Yeni Kitap Ekle' })).toBeInTheDocument()
  })

  it('mevcut bir kitabı günceller (Güncelleme)', async () => {
    const { user } = renderApp()
    await user.click(screen.getByRole('link', { name: 'Dune kitabını düzenle' }))
    expect(screen.getByRole('heading', { name: 'Kitabı Düzenle' })).toBeInTheDocument()

    // Form mevcut bilgilerle dolu gelir
    const title = screen.getByLabelText(/Kitap adı/)
    expect(title).toHaveValue('Dune')
    expect(screen.getByLabelText(/Toplam sayfa/)).toHaveValue(712)

    await user.clear(title)
    await user.type(title, 'Dune: Çöl Gezegeni')
    await user.click(screen.getByRole('radio', { name: 'Okunuyor' }))
    const current = screen.getByLabelText('Okunan sayfa')
    await user.clear(current)
    await user.type(current, '356')
    await user.click(screen.getByRole('button', { name: 'Değişiklikleri Kaydet' }))

    const card = screen.getByRole('article', { name: 'Dune: Çöl Gezegeni' })
    expect(within(card).getByText('Okunuyor')).toBeInTheDocument()
    expect(within(card).getByText('%50')).toBeInTheDocument()
    expect(screen.queryByRole('article', { name: 'Dune' })).not.toBeInTheDocument()
    expect(bookCards()).toHaveLength(5)
  })

  it('düzenlemeden vazgeçince değişiklik kaydedilmez', async () => {
    const { user } = renderApp()
    await user.click(screen.getByRole('link', { name: 'Dune kitabını düzenle' }))
    await user.clear(screen.getByLabelText(/Kitap adı/))
    await user.type(screen.getByLabelText(/Kitap adı/), 'Değişmemeli')
    await user.click(screen.getByRole('button', { name: 'Vazgeç' }))
    expect(screen.getByRole('article', { name: 'Dune' })).toBeInTheDocument()
    expect(screen.queryByRole('article', { name: 'Değişmemeli' })).not.toBeInTheDocument()
  })

  it('onay alındıktan sonra kitabı siler (Silme)', async () => {
    const { user } = renderApp()
    await user.click(screen.getByRole('button', { name: 'Tutunamayanlar kitabını sil' }))

    const dialog = screen.getByRole('alertdialog', { name: 'Kitabı sil' })
    expect(within(dialog).getByText(/“Tutunamayanlar” kitabını silmek istediğine emin misin/)).toBeInTheDocument()

    // Önce vazgeç: kitap silinmemeli
    await user.click(within(dialog).getByRole('button', { name: 'Vazgeç' }))
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    expect(bookCards()).toHaveLength(5)

    // Sonra onayla: kitap silinmeli
    await user.click(screen.getByRole('button', { name: 'Tutunamayanlar kitabını sil' }))
    await user.click(screen.getByRole('button', { name: 'Evet, sil' }))
    expect(screen.queryByRole('article', { name: 'Tutunamayanlar' })).not.toBeInTheDocument()
    expect(bookCards()).toHaveLength(4)
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')).toHaveLength(4)
  })

  it('Escape tuşu silme penceresini kapatır', async () => {
    const { user } = renderApp()
    await user.click(screen.getByRole('button', { name: 'Dune kitabını sil' }))
    expect(screen.getByRole('alertdialog')).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    expect(bookCards()).toHaveLength(5)
  })

  it('arama ve filtreleme yapar', async () => {
    const { user } = renderApp()
    await user.type(screen.getByPlaceholderText(/Kitap adı veya yazar ara/), 'oğuz')
    expect(cardTitles()).toEqual(['Tutunamayanlar'])

    await user.click(screen.getByRole('button', { name: 'Filtreleri temizle' }))
    await user.selectOptions(screen.getByLabelText('Duruma göre filtrele'), 'okundu')
    expect(cardTitles()).toHaveLength(2)

    await user.selectOptions(screen.getByLabelText('Türe göre filtrele'), 'Polisiye')
    expect(screen.getByText('Eşleşen kitap bulunamadı')).toBeInTheDocument()
  })

  it('tüm kitaplar silinince boş durumu gösterir ve örnek kitapları geri yükler', async () => {
    saveBooks([])
    const { user } = renderApp()
    expect(screen.getByText('Kitaplığın henüz boş')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Örnek kitapları yükle' }))
    expect(bookCards()).toHaveLength(5)
  })

  it('kayıtlı veriler sayfa yenilendiğinde korunur', () => {
    const [book] = createSampleBooks()
    saveBooks([{ ...book, title: 'Kalıcı Kitap' }])
    renderApp()
    expect(cardTitles()).toEqual(['Kalıcı Kitap'])
  })

  it('olmayan bir kitabın düzenleme sayfasında uyarı gösterir', () => {
    renderApp('/duzenle/olmayan-id')
    expect(screen.getByText('Kitap bulunamadı')).toBeInTheDocument()
  })

  it('bilinmeyen adreste 404 sayfasını gösterir', () => {
    renderApp('/boyle-bir-sayfa-yok')
    expect(screen.getByText('Sayfa bulunamadı (404)')).toBeInTheDocument()
  })

  it('hakkında sayfasında CRUD işlemlerini açıklar', async () => {
    const { user } = renderApp()
    await user.click(screen.getByRole('link', { name: 'Hakkında' }))
    expect(screen.getByRole('heading', { name: 'Proje Hakkında' })).toBeInTheDocument()
    for (const op of ['Ekle (Create)', 'Listele (Read)', 'Güncelle (Update)', 'Sil (Delete)']) {
      expect(screen.getByText(op)).toBeInTheDocument()
    }
  })
})

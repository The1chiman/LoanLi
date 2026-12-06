import { useState } from 'react'
import { exportRows, HEADERS } from './exportRows'
import Icon from '../../components/Icon.jsx'

// e.g. loans-2026-12-06. No email or user ID in filenames.
const fileName = () => `loans-${new Date().toLocaleDateString('en-CA')}`
const twoDecimals = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

// import() downloads each library only when its button is first clicked.
async function toPdf(rows) {
  const { jsPDF } = await import('jspdf')
  const { default: autoTable } = await import('jspdf-autotable')
  const pdf = new jsPDF({ orientation: 'landscape' })
  pdf.text('Loan entries', 14, 15)
  autoTable(pdf, {
    startY: 22,
    head: [HEADERS],
    // Plain numbers: the built-in PDF fonts can't draw symbols such as the peso sign.
    body: rows.map(([name, amount, paid, balance, ...rest]) => [name, twoDecimals(amount), twoDecimals(paid), twoDecimals(balance), ...rest]),
    headStyles: { fillColor: '#9f521f' }, // files keep one fixed color
  })
  pdf.save(`${fileName()}.pdf`)
}

async function toExcel(rows) {
  const XLSX = await import('xlsx')
  const sheet = XLSX.utils.aoa_to_sheet([HEADERS, ...rows])
  // Amounts stay real numbers, so Excel can add them. This sets how they look.
  rows.forEach((_, i) => [1, 2, 3].forEach((c) => { sheet[XLSX.utils.encode_cell({ r: i + 1, c })].z = '#,##0.00' }))
  sheet['!cols'] = [30, 14, 14, 14, 18, 12, 12, 8, 22].map((wch) => ({ wch }))
  const book = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(book, sheet, 'Loans')
  XLSX.writeFile(book, `${fileName()}.xlsx`)
}

export default function ExportButtons({ loans, categories }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function run(make) {
    setBusy(true)
    setError('')
    try {
      await make(exportRows(loans, categories))
    } catch (err) {
      console.error(err)
      setError('Export failed. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="space-y-2">
      <div className="flex flex-wrap gap-3">
        <button className="btn flex items-center gap-1" disabled={busy} onClick={() => run(toPdf)}>
          <Icon name="picture_as_pdf" /> Export PDF
        </button>
        <button className="btn flex items-center gap-1" disabled={busy} onClick={() => run(toExcel)}>
          <Icon name="table" /> Export Excel
        </button>
      </div>
      <p className="text-xs text-muted">Includes paid and unpaid loans. Files are not password protected.</p>
      <p role="alert" className="error text-sm empty:hidden">{error}</p>
    </section>
  )
}

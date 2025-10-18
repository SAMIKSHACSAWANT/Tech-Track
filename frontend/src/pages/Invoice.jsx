import { useEffect, useState } from 'react'
import api from '../lib/api.js'

export default function Invoice() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { (async () => {
    const { data } = await api.get('/invoices')
    setRows(data); setLoading(false)
  })() }, [])

  function downloadPdf(id) {
    // Placeholder for PDF download
    alert(`Download invoice ${id} as PDF`)
  }

  if (loading) return 'Loading...'
  return (
    <div className="bg-white rounded shadow">
      <div className="p-4 border-b"><h2 className="text-lg font-semibold">Invoices</h2></div>
      <div className="p-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-3 py-2 text-left">Invoice ID</th>
              <th className="px-3 py-2 text-left">Order</th>
              <th className="px-3 py-2 text-left">Status</th>
              <th className="px-3 py-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id} className="border-t">
                <td className="px-3 py-2">{r.id}</td>
                <td className="px-3 py-2">{r.order_id} ({r.order_type})</td>
                <td className="px-3 py-2">{r.status}</td>
                <td className="px-3 py-2">
                  <button onClick={()=>downloadPdf(r.id)} className="px-2 py-1 border rounded">PDF</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}



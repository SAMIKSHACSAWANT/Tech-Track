import { useEffect, useMemo, useState } from 'react'
import api from '../lib/api.js'

function daysBetween(a, b) { return Math.ceil((b - a) / (1000*60*60*24)) }

export default function Product() {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { (async () => {
    const [products, orders] = await Promise.all([
      api.get('/products'),
      api.get('/orders?page=1&pageSize=100')
    ])
    const byId = Object.fromEntries(products.data.map(p=>[p.id,p]))
    const merged = orders.data.data.map(o => ({
      id: o.id,
      product: byId[o.product_id],
      dateReceived: o.created_at,
      rentStart: o.created_at,
      city: '-', email: '-', user: o.user_name || '-', serial: '-', mobile: '-',
    }))
    setRows(merged); setLoading(false)
  })() }, [])

  const now = useMemo(()=>new Date(), [])

  if (loading) return 'Loading...'
  return (
    <div className="bg-white rounded shadow">
      <div className="p-4 border-b"><h2 className="text-lg font-semibold">Products</h2></div>
      <div className="p-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-3 py-2 text-left">SR Number</th>
              <th className="px-3 py-2 text-left">Date Received</th>
              <th className="px-3 py-2 text-left">Rent Start Date</th>
              <th className="px-3 py-2 text-left">City</th>
              <th className="px-3 py-2 text-left">Email</th>
              <th className="px-3 py-2 text-left">User</th>
              <th className="px-3 py-2 text-left">Serial</th>
              <th className="px-3 py-2 text-left">Mobile</th>
              <th className="px-3 py-2 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, idx) => (
              <tr key={r.id} className="border-t">
                <td className="px-3 py-2">{idx+1}</td>
                <td className="px-3 py-2">{new Date(r.dateReceived).toLocaleDateString()}</td>
                <td className="px-3 py-2">{new Date(r.rentStart).toLocaleDateString()} ({daysBetween(new Date(r.rentStart), now)} days)</td>
                <td className="px-3 py-2">{r.city}</td>
                <td className="px-3 py-2">{r.email}</td>
                <td className="px-3 py-2">{r.user}</td>
                <td className="px-3 py-2">{r.serial}</td>
                <td className="px-3 py-2">{r.mobile}</td>
                <td className="px-3 py-2"><button className="px-2 py-1 border rounded">Manage</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}



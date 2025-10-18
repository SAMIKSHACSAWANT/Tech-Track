import { useEffect, useState } from 'react'
import api from '../lib/api.js'
import Pagination from '../components/Pagination.jsx'

export default function TicketStatus() {
  const [query, setQuery] = useState('')
  const [data, setData] = useState({ data: [], page: 1, pageSize: 10, total: 0 })
  const [loading, setLoading] = useState(true)

  async function load(page = 1) {
    setLoading(true)
    try {
      const res = await api.get(`/tickets?page=${page}&pageSize=10`)
      const filtered = query
        ? { ...res.data, data: res.data.data.filter(r => (r.user_name||'').toLowerCase().includes(query.toLowerCase())) }
        : res.data
      setData(filtered)
    } finally { setLoading(false) }
  }

  useEffect(() => { load(1) }, [])
  useEffect(() => { const id = setTimeout(()=>load(1), 300); return ()=>clearTimeout(id) }, [query])

  return (
    <div className="bg-white rounded shadow">
      <div className="p-4 border-b flex items-center justify-between">
        <h2 className="text-lg font-semibold">Ticket Status</h2>
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search user" className="border rounded px-3 py-1" />
      </div>
      <div className="p-4 overflow-x-auto">
        {loading ? 'Loading...' : (
          <table className="min-w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-3 py-2 text-left">Ticket ID</th>
                <th className="px-3 py-2 text-left">User</th>
                <th className="px-3 py-2 text-left">Issue</th>
                <th className="px-3 py-2 text-left">Date</th>
                <th className="px-3 py-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.data.map((r) => (
                <tr key={r.id} className="border-t">
                  <td className="px-3 py-2">{r.id}</td>
                  <td className="px-3 py-2">{r.user_name || '-'}</td>
                  <td className="px-3 py-2">{r.issue}</td>
                  <td className="px-3 py-2">{new Date(r.created_at).toLocaleDateString()}</td>
                  <td className="px-3 py-2">{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <div className="mt-4">
          <Pagination page={data.page} pageSize={data.pageSize} total={data.total} onChange={(p)=>load(p)} />
        </div>
      </div>
    </div>
  )
}



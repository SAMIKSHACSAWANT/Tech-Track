import { useEffect, useState } from 'react'
import api from '../lib/api.js'

export default function NewOrder() {
  const [products, setProducts] = useState([])
  const [selected, setSelected] = useState(null)
  const [creating, setCreating] = useState(false)

  useEffect(() => { (async () => {
    const { data } = await api.get('/products')
    setProducts(data)
  })() }, [])

  async function createOrder() {
    if (!selected) return
    setCreating(true)
    try {
      // Demo user id = 1
      await api.post('/orders', { userId: 1, productId: selected, type: 'RENTAL' })
      alert('Order created')
    } finally { setCreating(false) }
  }

  return (
    <div className="bg-white rounded shadow">
      <div className="p-4 border-b"><h2 className="text-lg font-semibold">New Order</h2></div>
      <div className="p-4 overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-3 py-2 text-left">SR Number</th>
              <th className="px-3 py-2 text-left">Select</th>
              <th className="px-3 py-2 text-left">Product Name</th>
              <th className="px-3 py-2 text-left">Specification</th>
              <th className="px-3 py-2 text-left">Monthly Rent</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, idx) => (
              <tr key={p.id} className="border-t">
                <td className="px-3 py-2">{idx+1}</td>
                <td className="px-3 py-2">
                  <input type="radio" name="sel" onChange={()=>setSelected(p.id)} checked={selected===p.id} />
                </td>
                <td className="px-3 py-2">{p.name}</td>
                <td className="px-3 py-2">{p.specification}</td>
                <td className="px-3 py-2">${Number(p.monthly_rent).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="mt-4">
          <button disabled={!selected||creating} onClick={createOrder} className="px-4 py-2 rounded bg-blue-600 text-white">
            {creating ? 'Creating...' : 'Add Order'}
          </button>
        </div>
      </div>
    </div>
  )
}



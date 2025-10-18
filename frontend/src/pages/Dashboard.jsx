import { useEffect, useState } from 'react'
import api from '../lib/api.js'

export default function Dashboard() {
  const [summary, setSummary] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const [products, orders] = await Promise.all([
          api.get('/products'),
          api.get('/orders?page=1&pageSize=5')
        ])
        setSummary({
          mac: products.data.filter(p=>/mac/i.test(p.specification)).length,
          windows: products.data.filter(p=>/windows/i.test(p.specification)).length,
          ios: products.data.filter(p=>/ios/i.test(p.specification)).length,
          android: products.data.filter(p=>/android/i.test(p.specification)).length,
          allSystems: products.data.length,
          allDevices: products.data.length,
          activeRentals: orders.data.data.filter(o=>o.status!=='RETURNED').length
        })
      } finally { setLoading(false) }
    }
    load()
  }, [])

  const Card = ({ title, value }) => (
    <div className="bg-white p-4 rounded shadow">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="text-2xl font-bold">{value}</div>
    </div>
  )

  if (loading) return <div>Loading...</div>
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <Card title="Mac" value={summary.mac} />
      <Card title="Windows" value={summary.windows} />
      <Card title="All Systems" value={summary.allSystems} />
      <Card title="iOS" value={summary.ios} />
      <Card title="Android" value={summary.android} />
      <Card title="All Devices" value={summary.allDevices} />
      <Card title="Active Rentals" value={summary.activeRentals} />
    </div>
  )
}



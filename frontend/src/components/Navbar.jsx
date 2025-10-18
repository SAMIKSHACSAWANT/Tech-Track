import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext.jsx'

export default function Navbar() {
  const { token, user, logout } = useAuth()
  const navigate = useNavigate()
  const navItem = (to, label) => (
    <NavLink to={to} className={({isActive}) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-blue-50'}`}>
      {label}
    </NavLink>
  )
  return (
    <nav className="bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/" className="text-xl font-bold text-blue-600">TechTrack</Link>
            {token && (
              <div className="hidden md:flex gap-2">
                {navItem('/', 'Dashboard')}
                {navItem('/new-order', 'New Order')}
                {navItem('/order-status', 'Order Status')}
                {navItem('/ticket-status', 'Ticket Status')}
                {navItem('/product', 'Product')}
                {navItem('/invoice', 'Invoice')}
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            {token ? (
              <>
                <span className="text-sm text-gray-600">{user?.name}</span>
                <button onClick={() => { logout(); navigate('/login') }} className="px-3 py-2 text-sm rounded-md bg-gray-100 hover:bg-gray-200">Logout</button>
              </>
            ) : (
              <NavLink to="/login" className="px-3 py-2 text-sm rounded-md bg-blue-600 text-white">Login</NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}



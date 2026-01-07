import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Home from './pages/Home'
import Categories from './pages/Categories'
import Delivery from './pages/Delivery'
import Payment from './pages/Payment'
import Product from './pages/Product'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/categories/:category" element={<Categories />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/delivery" element={<Delivery />} />
            <Route path="/payment" element={<Payment />} />
          </Routes>
        </main>
        <footer className="bg-[var(--color-dark)] text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Pacific Northwest X-Ray Inc.</h3>
                <p className="text-gray-300 text-sm">
                  P.O. Box 625<br />
                  Gresham, OR 97030<br />
                  U.S.A.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Contact</h3>
                <p className="text-gray-300 text-sm">
                  Phone: 1-503-667-3000<br />
                  Toll-Free: 800-827-9729<br />
                  Email: SalesD@pnwx.com
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="/categories" className="text-gray-300 hover:text-white">
                      Categories
                    </a>
                  </li>
                  <li>
                    <a href="/delivery" className="text-gray-300 hover:text-white">
                      Delivery
                    </a>
                  </li>
                  <li>
                    <a href="/payment" className="text-gray-300 hover:text-white">
                      Payment
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400">
              <p>&copy; 1997-2025 Pacific Northwest X-Ray Inc. - All Rights Reserved</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App

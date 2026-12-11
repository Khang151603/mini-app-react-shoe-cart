import { CartPanel } from './components/CartPanel'
import { ProductsPanel } from './components/ProductsPanel'
import './App.css'

export default function App() {
  return (
    <main className="mainContent">
      <ProductsPanel />
      <CartPanel />
    </main>
  )
}

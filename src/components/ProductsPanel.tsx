import { products } from '../data/products'
import { useCart } from '../context/CartProvider'
import { BrandMark } from './BrandMark'
import { ProductCard } from './ProductCard'

export function ProductsPanel() {
  const { items, addOrIncreaseItem } = useCart()

  return (
    <section className="card" aria-labelledby="products-title">
      <div className="cardTop">
        <BrandMark />
      </div>
      <h1 className="cardTitle" id="products-title">
        Our Products
      </h1>
      <div className="cardBody">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            inCart={items.some((item) => item.product.id === product.id)}
            onAdd={() => addOrIncreaseItem(product)}
          />
        ))}
      </div>
    </section>
  )
}

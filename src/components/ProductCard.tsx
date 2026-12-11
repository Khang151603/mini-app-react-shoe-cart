import type { Product } from '../data/products'
import { formatCurrency } from '../utils/formatCurrency'

type ProductCardProps = {
  product: Product
  inCart: boolean
  onAdd: () => void
}

export function ProductCard({ product, inCart, onAdd }: ProductCardProps) {
  return (
    <article className="shopItem">
      <div
        className="shopItem_image"
        style={{ backgroundColor: product.color }}
      >
        <img src={product.image} alt={product.name} />
      </div>
      <h2 className="shopItem_name">{product.name}</h2>
      <p className="shopItem_description">{product.description}</p>
      <div className="shopItem_bottom">
        <strong className="shopItem_price">
          {formatCurrency(product.price)}
        </strong>
        <button
          className="shopItem_button"
          type="button"
          onClick={onAdd}
          aria-label={`Add ${product.name} to cart`}
        >
          {inCart ? 'ADDED' : 'ADD TO CART'}
        </button>
      </div>
    </article>
  )
}

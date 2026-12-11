import type { CartEntry } from '../context/CartProvider'
import { formatCurrency } from '../utils/formatCurrency'

type CartItemProps = {
  item: CartEntry
  onDecrease: () => void
  onIncrease: () => void
  onRemove: () => void
}

export function CartItem({
  item,
  onDecrease,
  onIncrease,
  onRemove,
}: CartItemProps) {
  const { product, quantity } = item

  return (
    <li className="cardItem">
      <div className="cardItem_left">
        <div
          className="cardItem_image"
          style={{ backgroundColor: product.color }}
        >
          <img src={product.image} alt={product.name} />
        </div>
      </div>
      <div className="cardItem_right">
        <h3 className="cardItem_name">{product.name}</h3>
        <strong className="cardItem_price">
          {formatCurrency(product.price * quantity)}
        </strong>
        <div className="cartItem_actions">
          <div className="cartItem_count" aria-label="Quantity">
            <button
              className="cartItem_button"
              type="button"
              onClick={onDecrease}
              aria-label={`Decrease ${product.name} quantity`}
            >
              −
            </button>
            <span className="cartItem_number" aria-live="polite">
              {quantity}
            </span>
            <button
              className="cartItem_button"
              type="button"
              onClick={onIncrease}
              aria-label={`Increase ${product.name} quantity`}
            >
              +
            </button>
          </div>
          <button
            className="carItem_remove"
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${product.name} from cart`}
            title="Remove item"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M9 7V4h6v3m3 0-.8 13H6.8L6 7m4 3v6m4-6v6" />
            </svg>
          </button>
        </div>
      </div>
    </li>
  )
}

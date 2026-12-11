import { useCart } from '../context/CartProvider'
import { formatCurrency } from '../utils/formatCurrency'
import { BrandMark } from './BrandMark'
import { CartItem } from './CartItem'

export function CartPanel() {
  const {
    items,
    itemCount,
    total,
    addOrIncreaseItem,
    removeItem,
    decreaseItem,
  } = useCart()

  return (
    <section className="card" aria-labelledby="cart-title">
      <div className="cardTop">
        <BrandMark />
        <span className="cart-count">Total: {itemCount}</span>
      </div>
      <div className="cardTitle">
        <h2 id="cart-title">Your cart</h2>
        <strong className="card_amount">{formatCurrency(total)}</strong>
      </div>
      {items.length > 0 && (
        <ul className="cardBody cart-list" aria-labelledby="cart-title">
          {items.map((item) => (
            <CartItem
              key={item.product.id}
              item={item}
              onDecrease={() => decreaseItem(item.product.id)}
              onIncrease={() => addOrIncreaseItem(item.product)}
              onRemove={() => removeItem(item.product.id)}
            />
          ))}
        </ul>
      )}
    </section>
  )
}

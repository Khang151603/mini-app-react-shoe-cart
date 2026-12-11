import React from 'react'
import type { Product } from '../data/products'

export interface CartEntry {
  product: Product
  quantity: number
}

interface CartContextProps {
  items: CartEntry[]
  itemCount: number
  total: number
  addOrIncreaseItem: (product: Product) => void
  removeItem: (productId: string) => void
  decreaseItem: (productId: string) => void
}

export const CartContext = React.createContext<CartContextProps | undefined>(
  undefined,
)

export const CartProvider = ({ children }: React.PropsWithChildren) => {
  const [items, setItems] = React.useState<CartEntry[]>([])

  const itemCount = items.reduce(
    (sum, item) => sum + item.quantity,
    0,
  )

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  )

  function addOrIncreaseItem(product: Product) {
    setItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.product.id === product.id,
      )

      if (existingItem) {
        return currentItems.map((item) => {
          if (item.product.id === product.id) {
            return { ...item, quantity: item.quantity + 1 }
          }
          return item
        })
      }

      return [...currentItems, { product, quantity: 1 }]
    })
  }

  function removeItem(productId: string) {
    setItems((currentItems) => {
      return currentItems.filter((item) => item.product.id !== productId)
    })
  }

  function decreaseItem(productId: string) {
    setItems((currentItems) => {
      const itemToDecrease = currentItems.find(
        (item) => item.product.id === productId,
      )

      if (!itemToDecrease) {
        return currentItems
      }

      if (itemToDecrease.quantity === 1) {
        return currentItems.filter((item) => item.product.id !== productId)
      }

      return currentItems.map((item) => {
        if (item.product.id === productId) {
          return { ...item, quantity: item.quantity - 1 }
        }
        return item
      })
    })
  }

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        total,
        addOrIncreaseItem,
        removeItem,
        decreaseItem,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = React.useContext(CartContext)

  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }

  return context
}

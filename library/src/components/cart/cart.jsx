import React, { useState, useEffect } from 'react'
import styles from './cart.module.css'
import { Link } from 'react-router-dom'
import Cover1 from './/../../assets/book1.jpg'
import Cover2 from './/../../assets/book2.jpg'
import Cover3 from './/../../assets/book3.jpg'
import Cover4 from './/../../assets/book4.jpg'
import Cover5 from './/../../assets/book5.jpg'
import Cover6 from './/../../assets/book6.jpg'
import Cover7 from './/../../assets/book7.jpg'
import Cover8 from './/../../assets/book8.jpg'
import Cover9 from './/../../assets/book9.jpg'
import Cover10 from './/../../assets/book10.jpg'

const Cart = () => {
  const [cartItems, setCartItems] = useState([])

  // Load cart from localStorage based on current user
  useEffect(() => {
    const loadUserCart = () => {
      try {
        const currentUserRaw = localStorage.getItem('currentUser')
        if (!currentUserRaw) {
          // No user logged in, start with empty cart
          setCartItems([])
          return
        }

        const currentUser = JSON.parse(currentUserRaw)
        const userId = currentUser.id
        const cartKey = `cart_${userId}`
        const userCartRaw = localStorage.getItem(cartKey)
        const userCart = userCartRaw ? JSON.parse(userCartRaw) : []
        setCartItems(userCart)
      } catch (err) {
        console.error('Error loading cart:', err)
        setCartItems([])
      }
    }

    loadUserCart()

    // Listen for cart updates from same-tab events
    const handleCartUpdate = () => {
      loadUserCart()
    }
    window.addEventListener('cartUpdated', handleCartUpdate)

    return () => {
      window.removeEventListener('cartUpdated', handleCartUpdate)
    }
  }, [])

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(id)
      return
    }
    const updatedCart = cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    )
    setCartItems(updatedCart)
    saveCartToUser(updatedCart)
  }

  const removeItem = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id)
    setCartItems(updatedCart)
    saveCartToUser(updatedCart)
  }

  const saveCartToUser = (cartData) => {
    try {
      const currentUserRaw = localStorage.getItem('currentUser')
      if (!currentUserRaw) return

      const currentUser = JSON.parse(currentUserRaw)
      const userId = currentUser.id
      const cartKey = `cart_${userId}`
      localStorage.setItem(cartKey, JSON.stringify(cartData))
    } catch (err) {
      console.error('Error saving cart:', err)
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  return (
    <div className={styles.cartContainer}>
      <div className={styles.cartHeader}>
        <h1>Shopping Cart</h1>
        <p className={styles.itemCount}>{cartItems.length} item{cartItems.length !== 1 ? 's' : ''}</p>
      </div>

      <div className={`${styles.cartContent} ${cartItems.length === 0 ? styles.isEmpty : ''}`}>
        {/* Cart Items Section */}
        <div className={styles.cartItems}>
          {cartItems.length > 0 ? (
            <>
              <div className={styles.itemsHeader}>
                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Total</span>
                <span></span>
              </div>
              {cartItems.map(item => (
                <div key={item.id} className={styles.cartItem}>
                  <div className={styles.itemDetails}>
                    <img src={item.image} alt={item.title} className={styles.itemImage} />
                    <h4>{item.title}</h4>
                  </div>
                  <div className={styles.itemPrice}>
                    ${item.price.toFixed(2)}
                  </div>
                  <div className={styles.quantityControl}>
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className={styles.qtyBtn}>−</button>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, Math.max(1, parseInt(e.target.value) || 1))}
                      className={styles.qtyInput}
                    />
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className={styles.qtyBtn}>+</button>
                  </div>
                  <div className={styles.itemTotal}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className={styles.removeBtn}
                    title="Remove item"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </>
          ) : (
            <div className={styles.emptyCart}>
              <p>Your cart is empty</p>
              <Link to="/" className={styles.continueShopping}>Continue Shopping</Link>
            </div>
          )}
        </div>

        {/* Summary Section */}
        {cartItems.length > 0 && (
          <div className={styles.cartSummary}>
            <h2>Order Summary</h2>

            <div className={styles.summaryItem}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div className={styles.summaryItem}>
              <span>Tax (10%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>

            <div className={styles.divider}></div>

            <div className={styles.summaryTotal}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button className={styles.checkoutBtn}>
              Proceed to Checkout
            </button>

            <Link to="/" className={styles.continueShoppingLink}>
              ← Continue Shopping
            </Link>

            <div className={styles.trustBadges}>
              <div className={styles.badge}>🔒 Secure Checkout</div>
              <div className={styles.badge}>📦 Free Shipping Over $50</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart

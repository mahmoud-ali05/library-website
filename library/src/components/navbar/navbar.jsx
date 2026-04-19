import React, { useEffect, useState } from 'react'
import styles from './navbar.module.css'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = ({ searchTerm, setSearchTerm }) => {
  const [user, setUser] = useState(null)
  const [showDropdown, setShowDropdown] = useState(false)
  const [cartCount, setCartCount] = useState(0)
  const navigate = useNavigate()

  // Function to sync user from localStorage
  const syncUserFromStorage = () => {
    try {
      const raw = localStorage.getItem('currentUser')
      const userData = raw ? JSON.parse(raw) : null
      setUser(userData)
    } catch (err) {
      console.error('Error parsing currentUser from localStorage:', err)
      setUser(null)
    }
  }

  // Function to sync cart count from localStorage
  const syncCartCount = () => {
    try {
      const currentUserRaw = localStorage.getItem('currentUser')
      if (!currentUserRaw) {
        setCartCount(0)
        return
      }

      const currentUser = JSON.parse(currentUserRaw)
      const userId = currentUser.id
      const cartKey = `cart_${userId}`
      const userCartRaw = localStorage.getItem(cartKey)
      const userCart = userCartRaw ? JSON.parse(userCartRaw) : []

      // Count total items (sum of quantities)
      const totalItems = userCart.reduce((sum, item) => sum + (item.quantity || 1), 0)
      setCartCount(totalItems)
    } catch (err) {
      console.error('Error syncing cart count:', err)
      setCartCount(0)
    }
  }

  // Sync on mount and whenever localStorage changes
  useEffect(() => {
    // Initial sync on mount
    syncUserFromStorage()
    syncCartCount()

    // Listen for storage changes (works across tabs and same-tab with a custom event)
    const handleStorageChange = (e) => {
      if (e.key === 'currentUser' || !e.key) {
        syncUserFromStorage()
      }
      syncCartCount()
    }

    // Listen for browser storage events
    window.addEventListener('storage', handleStorageChange)

    // Also listen for custom events dispatched from login/register
    window.addEventListener('userUpdated', syncUserFromStorage)

    // Listen for cart updates
    window.addEventListener('cartUpdated', syncCartCount)

    // Sync on visibility change
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        syncUserFromStorage()
        syncCartCount()
      }
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)

    // Poll every 500ms to catch immediate updates (fallback)
    const interval = setInterval(() => {
      syncUserFromStorage()
      syncCartCount()
    }, 500)

    return () => {
      window.removeEventListener('storage', handleStorageChange)
      window.removeEventListener('userUpdated', syncUserFromStorage)
      window.removeEventListener('cartUpdated', syncCartCount)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      clearInterval(interval)
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('currentUser')
    setUser(null)
    setShowDropdown(false)
    navigate('/login')
  }

  return (
    <>
      <nav className={`navbar navbar-expand-lg bg-body-tertiary ${styles.navContainer}`}>
        <div className="container-fluid">
          <Link to="/" className="navbar-brand">The Readers</Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About Us</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact Us</Link>
              </li>
            </ul>

            <div className="d-flex align-items-center">
              <form
                className="d-flex me-3"
                role="search"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Search"
                  aria-label="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="btn btn-outline-success" type="submit">Search</button>
              </form>

              {/* Cart Icon */}
              <Link to="/cart" className={styles.cartLink}>
                <div className={styles.cartIcon}>
                  🛒
                  {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
                </div>
              </Link>

              {!user ? (
                <div className="d-flex gap-2 ms-3">
                  <Link to="/login" className="btn btn-sm btn-outline-primary">Login</Link>
                  <Link to="/register" className="btn btn-sm btn-primary">Register</Link>
                </div>
              ) : (
                <div className={`d-flex align-items-center gap-2 ${styles.userSection}`}>
                  <div className={styles.userInfo}>
                    <div className={styles.userName}>{user.name || user.email}</div>
                    <div className={styles.userEmail}>{user.email}</div>
                  </div>
                  <div className={styles.dropdownContainer}>
                    <button
                      className={styles.dropdownToggle}
                      onClick={() => setShowDropdown(!showDropdown)}
                    >
                      ⋮
                    </button>
                    {showDropdown && (
                      <div className={styles.dropdownMenu}>
                        <button
                          onClick={handleLogout}
                          className={styles.logoutBtn}
                        >
                          Logout
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar

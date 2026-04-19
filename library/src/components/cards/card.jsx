import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './card.module.css'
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
import Reviews from '../reviews/reviews.jsx'
const Card = ({ searchTerm }) => {
  const [addedBookId, setAddedBookId] = useState(null)
  const books = [
    { id: 1, title: 'Building Products', description: 'Focuses on how to effectively use machine learning to build real-world products.', cover: Cover1, price: 29.99 },
    { id: 2, title: 'Smart Money secret', description: 'A story detailing how a couple escaped financial disaster by discovering control of their family\'s finances.', cover: Cover2, price: 19.99 },
    { id: 3, title: 'Zero to Deep Learning', description: 'A training course/bootcamp and book designed to take individuals with coding experience from zero to deep learning using Python.', cover: Cover3, price: 24.99 },
    { id: 4, title: 'Critical Thinking', description: 'It reveals the cognitive biases and heuristics that govern human thought, providing a deep under standing of why we make certain decisions.', cover: Cover4, price: 15.99 },
    { id: 5, title: 'War is Personal', description: 'A true, gripping eyewitness account of WWII Combat Marine Roy Wilkes during the Battle of Okinawa and personal aspects of the war and his struggle with PTSD.', cover: Cover5, price: 24.99 },
    { id: 6, title: 'All the Light We Cannot..', description: 'It interweaves the stories of Marie-Laure, a blind French girl who flees Paris with a valuable jewel', cover: Cover6, price: 18.99 },
    { id: 7, title: 'Conform: A Novel', description: 'A dystopian romance series debut set in the far future where a woman is torn between fulfilling a mandatory and joining a secret rebellion.', cover: Cover7, price: 14.99 },
    { id: 8, title: 'The Ascended', description: 'The first book in the Aesymarean Duet, a dark romantasy novel following twins Thais and Thatcher thrust into the deadly Trials.', cover: Cover8, price: 22.99 },
    { id: 9, title: 'The Shape of Wonder', description: 'Illuminates the lives and work of scientists to demystify the scientific process, revealing them as individuals.', cover: Cover9, price: 21.99 },
    { id: 10, title: 'Empire of AI', description: 'An eye-opening account of the history of OpenAI, exploring its culture, pursuit of artificial general intelligence (AGI).', cover: Cover10, price: 27.99 },
  ]

  const addToCart = (book, e) => {
    // Prevent Link parent navigation
    if (e) {
      e.preventDefault()
      e.stopPropagation()
    }

    try {
      const currentUserRaw = localStorage.getItem('currentUser')
      if (!currentUserRaw) {
        alert('Please login first to add items to cart')
        return
      }

      const currentUser = JSON.parse(currentUserRaw)
      const userId = currentUser.id
      const cartKey = `cart_${userId}`

      const raw = localStorage.getItem(cartKey)
      const cart = raw ? JSON.parse(raw) : []
      const idx = cart.findIndex((i) => i.id === book.id)
      if (idx > -1) {
        cart[idx].quantity = (cart[idx].quantity || 1) + 1
      } else {
        cart.push({ id: book.id, title: book.title, price: book.price, quantity: 1, image: book.cover })
      }
      localStorage.setItem(cartKey, JSON.stringify(cart))

      // Dispatch event to notify cart component
      window.dispatchEvent(new Event('cartUpdated'))

      // Show success message
      setAddedBookId(book.id)
      setTimeout(() => setAddedBookId(null), 2000)
    } catch (err) {
      console.error('Could not update cart', err)
    }
  }

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes((searchTerm || '').toLowerCase()) ||
    book.description.toLowerCase().includes((searchTerm || '').toLowerCase())
  )

  return (
    <>
      <div className={styles.cardContainer}>
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <div key={book.id} className={styles.cardParent}>
              <Link to={`/book/${book.id}`} className={styles.card}>
                <div className={styles.cardChild}>
                  <img src={book.cover} alt={book.title} className={styles.cardImage} />
                  <h3>{book.title}</h3>
                  <p>{book.description}</p>
                </div>
              </Link>

              <button
                className={`${styles.addToCartBtn} ${addedBookId === book.id ? styles.addedSuccess : ''}`}
                onClick={(e) => addToCart(book, e)}
              >
                {addedBookId === book.id ? '✓ Added to Cart' : 'Add to Cart'}
              </button>
            </div>
          ))
        ) : (
          <div className={styles.noResults}>
            <h3>No books found matching "{searchTerm}"</h3>
            <p>Try searching for something else!</p>
          </div>
        )}
      </div>
      <Reviews />
    </>
  )
}

export default Card
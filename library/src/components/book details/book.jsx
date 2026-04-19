import React from 'react'
import { useParams } from 'react-router-dom'
import styles from './book.module.css'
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

const Book = () => {
  const { id } = useParams()

  // map covers to book IDs
  const covers = {
    1: Cover1,
    2: Cover2,
    3: Cover3,
    4: Cover4,
    5: Cover5,
    6: Cover6,
    7: Cover7,
    8: Cover8,
    9: Cover9,
    10: Cover10,
  }

  const bookData = {
    // 1: { title: 'Book Title 1', author: 'Sean McClure', price: 29.99, publisher: 'Reilly Media', pages: 320, year: 2016 },
    1:{title: 'Building Products',price: 29.99 ,author: 'Sean McClure' , publisher: 'Reilly Media',year: 2016 , pages: 320 },
    2:{title: 'Smart Money secret',price: 19.99 ,author: 'Sean McClure' , publisher: 'Reilly Media',year: 2016 , pages: 320 },
    3:{title: 'Zero to Deep Learning',price: 24.99 ,author: 'Sean McClure' , publisher: 'Reilly Media',year: 2016 , pages: 320 },
    4:{title: 'Critical Thinking',price: 15.99 ,author: 'Sean McClure' , publisher: 'Reilly Media',year: 2016 , pages: 320 },
    5:{title: 'War is Personal',price: 24.99 ,author: 'Sean McClure' , publisher: 'Reilly Media',year: 2016 , pages: 320 },
    6:{title: 'All the Light We Cannot See',price: 18.99 ,author: 'Sean McClure' , publisher: 'Reilly Media',year: 2016 , pages: 320 },
    7:{title: 'Conform: A Novel',price: 14.99 ,author: 'Sean McClure' , publisher: 'Reilly Media',year: 2016 , pages: 320 },
    8:{title: 'The Ascended',price: 22.99 ,author: 'Sean McClure' , publisher: 'Reilly Media',year: 2016 , pages: 320 },
    9:{title: 'The Shape of Wonder',price: 21.99 ,author: 'Sean McClure' , publisher: 'Reilly Media',year: 2016 , pages: 320 },
    10:{title: 'Empire of AI',price: 27.99 ,author: 'Sean McClure' , publisher: 'Reilly Media',year: 2016 , pages: 320 },
  }

  const book = bookData[id] || bookData[1]
  const cover = covers[id] || covers[1]

  return (
    <div className={styles.bookContainer}>
      <div className={styles.bookContent}>
        <div className={styles.bookCover}>
          <img src={cover} alt={book.title} />
        </div>

        <div className={styles.bookDetails}>
          <h1 className={styles.bookTitle}>{book.title}</h1>
          <p className={styles.bookAuthor}>by {book.author}</p>

          <div className={styles.bookRating}>
            <span className={styles.stars}>★★★★★</span>
            <span className={styles.ratingText}>(245 reviews)</span>
          </div>

          <p className={styles.bookPrice}>${book.price}</p>

          <p className={styles.bookDescription}>
            This is a compelling book that explores profound themes and offers valuable insights. Perfect for readers looking for engaging content with meaningful storytelling and rich character development.
          </p>

          <div className={styles.bookMeta}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Publisher:</span>
              <span>{book.publisher}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Published:</span>
              <span>{book.year}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Pages:</span>
              <span>{book.pages}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Language:</span>
              <span>English</span>
            </div>
          </div>

          <div className={styles.bookActions}>
            <button className={`btn btn-primary ${styles.btnAddCart}`}>Add to Cart</button>
            <button className={`btn btn-outline-secondary ${styles.btnWishlist}`}>Add to Wishlist</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Book
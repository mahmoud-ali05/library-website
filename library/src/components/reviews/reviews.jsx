import React, { useState, useEffect, useRef } from 'react'
import styles from './reviews.module.css'

const Reviews = () => {
  const testimonials = [
    { id: 1, name: 'Amina R.', role: 'Student', img: 'https://i.pravatar.cc/80?img=12', text: 'Fast delivery, beautiful selection — highly recommended!', rating: 5 },
    { id: 2, name: 'Omar K.', role: 'Teacher', img: 'https://i.pravatar.cc/80?img=33', text: 'Great resources for class. Clean UI and clear descriptions.', rating: 5 },
    { id: 3, name: 'Sara L.', role: 'Developer', img: 'https://i.pravatar.cc/80?img=45', text: 'Modern look and intuitive navigation. Love it.', rating: 4 },
    { id: 4, name: 'Hassan M.', role: 'Researcher', img: 'https://i.pravatar.cc/80?img=56', text: 'Helpful previews and fair prices — will return.', rating: 4 },
  ]

  const pageSize = 2
  const pages = Math.ceil(testimonials.length / pageSize)
  const [page, setPage] = useState(0)
  const [paused, setPaused] = useState(false)
  const ref = useRef(null)

  // observe visibility to pause autoplay when off-screen
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => e && setPaused(!e.isIntersecting), { threshold: 0.2 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  // autoplay
  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setPage(p => (p + 1) % pages), 4200)
    return () => clearInterval(t)
  }, [pages, paused])

  // build pages as chunks
  const pagesArr = Array.from({ length: pages }, (_, i) =>
    testimonials.slice(i * pageSize, i * pageSize + pageSize)
  )

  return (
    <section
      ref={ref}
      className={styles.container}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-labelledby="reviewsTitle"
    >
      <div className={styles.bg} aria-hidden="true">
        <div className={styles.blob} />
        <div className={styles.blob2} />
      </div>

      <div className={styles.inner}>
        <div className={styles.header}>
          <h3 id="reviewsTitle">Reader Reviews</h3>
          <p className={styles.lead}>Real feedback from customers — use the cursor below to jump between sets.</p>
        </div>

        <div className={styles.viewport}>
          <div className={styles.track} style={{ transform: `translateX(-${page * 100}%)` }}>
            {pagesArr.map((chunk, idx) => (
              <div className={styles.page} key={idx}>
                {chunk.map((t) => (
                  <article className={styles.card} key={t.id}>
                    <div className={styles.top}>
                      <img src={t.img} alt={t.name} className={styles.avatar} />
                      <div>
                        <div className={styles.name}>{t.name}</div>
                        <div className={styles.role}>{t.role}</div>
                      </div>
                    </div>
                    <p className={styles.quote}>"{t.text}"</p>
                    <div className={styles.stars}>
                      {Array.from({ length: 5 }, (_, i) => (
                        <span key={i} className={i < t.rating ? styles.on : ''}>★</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>

          <div className={styles.cursor}>
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                className={`${styles.dot} ${page === i ? styles.active : ''}`}
                onClick={() => setPage(i)}
                aria-label={`Show reviews page ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Reviews
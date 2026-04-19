import React from 'react'
import styles from './footer.module.css'
import Image from '../../assets/logo1.png'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className={styles.footerContainer}>
      <div className={styles.footerGrid}>
        {/* Brand Section */}
        <div className={styles.footerSection}>
          <div className={styles.footerLogo}>
            <img src={Image} alt="The Readers Logo" />
          </div>
          <p className={styles.footerMission}>
            Empowering readers by providing a world-class selection of literature and a seamless shopping experience.
          </p>
        </div>

        {/* Links Section */}
        <div className={styles.footerSection}>
          <h4 className={styles.sectionTitle}>Quick Links</h4>
          <ul className={styles.footerList}>
            <li className={styles.footerItem}><Link to="/" className={styles.footerLink}>Home</Link></li>
            <li className={styles.footerItem}><Link to="/cart" className={styles.footerLink}>Cart</Link></li>
            <li className={styles.footerItem}><Link to="/about" className={styles.footerLink}>About Us</Link></li>
            <li className={styles.footerItem}><Link to="/contact" className={styles.footerLink}>Contact Us</Link></li>
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <hr className={styles.divider} />
        <p className={styles.copyright}>&copy; {new Date().getFullYear()} The Readers. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
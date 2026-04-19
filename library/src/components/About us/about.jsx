import React from 'react'
import styles from './about.module.css'

const About = () => {
    const team = [
        { name: "Mohamed Atef", role: "Backend Architect" },
        { name: "Hassan", role: "API & Security Engineer" },
        { name: "Mahmoud", role: "Frontend Developer" },
        { name: "Mostafa", role: "UI/UX Designer" },
    ]

    return (
        <div className={styles.aboutContainer}>
            <header className={styles.aboutHeader}>
                <h1>About The Readers</h1>
                <p>
                    Welcome to The Readers, your premier destination for discovering and acquiring world-class literature.
                    Our mission is to bridge the gap between authors and readers, providing a seamless and immersive
                    shopping experience for book enthusiasts worldwide.
                </p>
            </header>

            <section className={styles.teamSection}>
                <h2>Our Expert Team</h2>
                <div className={styles.teamGrid}>
                    {team.map((member, index) => (
                        <div key={index} className={styles.teamMember}>
                            <div className={styles.memberAvatar}>👤</div>
                            <h3>{member.name}</h3>
                            <p>{member.role}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}

export default About

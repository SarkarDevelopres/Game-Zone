"use client"
import Link from 'next/link'
import { React, useState, useRef, useEffect } from 'react'
import styles from './styles/navbar.module.css'
function Navbar() {
  return (
    <div className={styles.navMain}>  
        <div className={styles.logoDiv}>
            <h2>Wild-Wicket-War</h2>
        </div>
        <div className={styles.navLinks}>
            <Link href={'/'}>Home</Link>
            <Link href={'/'}>About</Link>
            <Link href={'/'}>Contact</Link>
            <Link href={'/login'}>Login</Link>
        </div>
    </div>
  )
}

export default Navbar
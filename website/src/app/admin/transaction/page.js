"use client"
import React, { useState, useEffect } from 'react'
import AdminSideBar from '../../../../components/AdminSideBar'
import styles from '../admin.module.css'

function Transaction() {
  return (
    <div className={styles.mainDiv}>
    <AdminSideBar page={"trans"} />
    <div className={styles.adminMainContent}>
        <h2>Transactions</h2>
    </div>
</div>
  )
}

export default Transaction
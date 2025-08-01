"use client"
import React, { useState, useEffect } from 'react'
import AdminSideBar from '../../../../components/AdminSideBar'
import styles from '../admin.module.css'

export function MessageComp({id, date, text, read,markAsRead}){

  return(
    <div className={styles.messageContainer}>
      <div className={styles.messageHead}>
        <span>{date}</span>
        <span>{id}</span>
      </div>
      <p className={styles.messageBody}>
         {text}
      </p>
      <div className={styles.messageBtns}>
        <button className={read ? styles.readBtn : styles.unreadBtn} onClick={markAsRead}>Mark As Read</button>
      </div>
    </div>
  )
}

function help() {
  const [messageList, setMessageList] = useState([
    {
      date:"31-07-2025 14:34",
      user_id:"388239kegyik293",
      text:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      read: false
    },
    {
      date:"31-07-2025 14:31",
      user_id:"401239kernik597",
      text:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      read: true
    },
    {
      date:"31-07-2025 14:34",
      user_id:"950239kegykod833",
      text:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      read: false
    },
  ])
  const markMessageAsRead = (index) => {
    setMessageList(prev => {
      const updated = [...prev];
      updated[index].read = true;
      return updated;
    });
  };
  return (
    <div className={styles.mainDiv}>
      <AdminSideBar page={"help"} />
      <div className={styles.adminMainContent}>
        <h2>Help & Support</h2>
        <div className={styles.bigContainer}>
          <h3>Messages</h3>
          <div className={styles.messageList}>
            {
              messageList.map((e,index)=>{
                return <MessageComp key={index} date={e.date} id={e.user_id} text={e.text} read={e.read} markAsRead={()=>markMessageAsRead(index)} />
              })
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default help
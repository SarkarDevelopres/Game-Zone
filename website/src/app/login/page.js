"use client"
import React, { useState } from 'react';
import { FaUser, FaLock } from "react-icons/fa";
import styles from './login.module.css';
import { useRouter } from 'next/navigation';


function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    const handleLogin = () => {
        if (email !== "testemail123@gmail.com" || password !== "0000") {
            alert("Wrong Credentials!!");
            return;
        }
        router.replace('/admin');
    };

    return (
        <div className={styles.mainDiv}>
            <div className={styles.containerDiv}>
                <h1>Welcome Admin</h1>
                <div className={styles.loginBox}>
                    <div className={styles.inputBox}>
                        <FaUser style={{ color: "#6e6e8a", marginLeft: 20 }} />
                        <input
                            type='email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder='Enter Email'
                        />
                    </div>
                    <div className={styles.inputBox}>
                        <FaLock style={{ color: "#6e6e8a", marginLeft: 20 }} />
                        <input
                            type='password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder='Enter Password'
                        />
                    </div>
                    <button onClick={handleLogin}>Log-In</button>
                </div>
            </div>
        </div>
    );
}

export default Login;

"use client"
import React, { useState, useEffect } from 'react'
import AdminSideBar from '../../../components/AdminSideBar'
import styles from './admin.module.css'
import { MdPersonOutline, MdInstallMobile } from "react-icons/md";
import { IoGameControllerOutline } from "react-icons/io5";
import { BsCashCoin } from "react-icons/bs";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { CategoryScale, LinearScale, BarElement, Title, PointElement, LineElement } from 'chart.js';
ChartJS.register(
    ArcElement, Tooltip, Legend,
    CategoryScale, LinearScale,
    BarElement, Title,
    PointElement, LineElement
);

import { Pie } from 'react-chartjs-2';
import { Line } from 'react-chartjs-2';
import { Bar } from 'react-chartjs-2';

export function LastGameComponent({ id, index, type, players, fee }) {
    return (
        <tr className={styles.gameCompDiv} style={{ borderBottom: "1px solid rgb(255,255,255,0.1)" }}>
            <td>{index + 1}</td>
            <td className={styles.gameCompData}>{id}</td>
            <td className={styles.gameCompData}>{type}</td>
            <td className={styles.gameCompData}>{players}</td>
            <td className={styles.gameCompData}>{`₹ ${fee}`}</td>
        </tr>
    )
}
export function LastTransactionComponent({ id, index, user, amount }) {
    return (
        <tr className={styles.gameCompDiv} style={{ borderBottom: "1px solid rgb(255,255,255,0.1)" }}>
            <td>{index + 1}</td>
            <td className={styles.gameCompData}>{id}</td>
            <td className={styles.gameCompData}>{user}</td>
            <td className={styles.gameCompData}>{`₹ ${amount}`}</td>
        </tr>
    )
}


function Admin() {
    const [totalUsers, setTotalUsers] = useState(0)
    const [activeGames, setActiveGames] = useState(5)
    const [revenueToday, setRevenueToday] = useState(4562)
    const [installs, setInstalls] = useState(2)
    const [lastGames, setLastGames] = useState([{ GameID: 4502, GameType: "Ludo 2P", Players: 2, EntryFee: "100" }, { GameID: 4412, GameType: "Ludo 4P", Players: 4, EntryFee: "100" }, { GameID: 4928, GameType: "Ludo 4P", Players: 4, EntryFee: "100" }, { GameID: 4319, GameType: "Ludo 2P", Players: 2, EntryFee: "150" }, { GameID: 4583, GameType: "Ludo 2P", Players: 2, EntryFee: "150" }])
    const [lastTransaction, setLastTransaction] = useState([{ TransactionID: "#8922GX", User: "Nawed123", Amount: "50" }, { TransactionID: "#8463HE", User: "Sarkar123", Amount: "200" }, { TransactionID: "#6954KQ", User: "Sarkar123", Amount: "50" }, { TransactionID: "#7372LP", User: "Nawed123", Amount: "100" }, { TransactionID: "#8427MZ", User: "User123", Amount: "150" }])

    const fecthData = async () => {
        try {
            const response = await fetch(`http://localhost:3000/api/admin/general`);

            const data = await response.json();
            console.log(data);
            
            if (data.success) {
                setTotalUsers( data.data )
            }
            else {
                Alert.alert(
                    'Netwrok Error!',                      // title
                    `Netwrok slow or connection disconnected, please try again!`,   // message
                    [{ text: 'OK' }]               // button array
                );
            }
        } catch (error) {
            console.error('Signup error:', error);
        }
    }

    useEffect(() => {
        fecthData()
    }, [])


    const pieData = {
        labels: ['Referral', 'In-Game', 'Purchases'],
        datasets: [
            {
                data: [12, 20, 50],
                backgroundColor: ['rgb(2, 73, 81)', 'rgb(0, 56, 100)', 'rgb(54 174 233)'],
                borderWidth: 0
            },
        ],
    };
    const lineData = {
        labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
            {
                label: 'Sales',
                data: [0, 0, 0, 1, 2],
                borderColor: '#36A2EB',
                fill: true,
            },
        ],
    };
    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: {
                    color: '#fff',   // Custom legend label color
                    font: {
                        size: 14,
                        weight: 'bold',
                    },
                    padding: 20
                }
            }
        },
        scales: {
            x: {
                grid: {
                    color: 'rgba(200, 200, 200, 0.2)' // X-axis grid lines
                },
                ticks: {
                    color: '#ccc' // optional: axis text color
                }
            },
            y: {
                grid: {
                    color: 'rgba(200, 200, 200, 0.2)' // Y-axis grid lines
                },
                ticks: {
                    color: '#ccc'
                }
            }
        }
    };

    const barData = {
        labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [
            {
                label: 'Data Used in MB',
                data: [0, 0, 0, 10, 38],
                backgroundColor: ['rgb(2, 73, 81)', 'rgb(0, 56, 100)', 'rgb(54 174 233)', 'rgb(90 104 233)', 'rgb(5 80 150)'],
            },
        ],
    };
    return (
        <div className={styles.mainDiv}>
            <AdminSideBar page={"home"} />
            <div className={styles.adminMainContent}>
                <h2>Welcome Sir,</h2>
                <div className={styles.dataCardList}>
                    <div className={styles.dataCard}>
                        <MdPersonOutline className={styles.dataIcon} />
                        <div className={styles.dataDetails}>
                            <p>Total Users</p>
                            <h3>{totalUsers}</h3>
                        </div>
                    </div>
                    <div className={styles.dataCard}>
                        <IoGameControllerOutline className={styles.dataIcon} />
                        <div className={styles.dataDetails}>
                            <p>Active Games</p>
                            <h3>{activeGames}</h3>
                        </div>
                    </div>
                    <div className={styles.dataCard}>
                        <BsCashCoin className={styles.dataIcon} />
                        <div className={styles.dataDetails}>
                            <p>{`Revenue (Today)`}</p>
                            <h3>{revenueToday}</h3>
                        </div>
                    </div>
                    <div className={styles.dataCard}>
                        <MdInstallMobile className={styles.dataIcon} />
                        <div className={styles.dataDetails}>
                            <p>{`No.of Installs`}</p>
                            <h3>{installs}</h3>
                        </div>
                    </div>
                </div>
                <div className={styles.graphZone}>
                    <div className={styles.graphDiv}>
                        <Line data={lineData} options={options} />
                    </div>
                    <div className={styles.graphDiv}>
                        <Pie data={pieData} options={{ ...options, cutout: '50%' }} />
                    </div>
                </div>
                <div className={styles.historyZone}>
                    <div className={styles.lastDataListDiv}>
                        <h3>Last Games Played</h3>
                        <div className={styles.gameCompDiv} style={{ backgroundColor: "#231a2b" }}>
                            <span className={styles.gameCompData}>Sl No</span>
                            <span className={styles.gameCompData}>GameID</span>
                            <span className={styles.gameCompData}>Game Type</span>
                            <span className={styles.gameCompData}>Players</span>
                            <span className={styles.gameCompData}>Entry fee</span>
                        </div>
                        <table className={styles.historyTable}>
                            <tbody>
                                {
                                    lastGames.map((e, index) => {
                                        return <LastGameComponent key={index} index={index} id={e.GameID} type={e.GameType} players={e.Players} fee={e.EntryFee} />
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                    <div className={styles.lastDataListDiv}>
                        <h3>Last Games Played</h3>
                        <div className={styles.gameCompDiv} style={{ backgroundColor: "#231a2b" }}>
                            <span className={styles.gameCompData}>Sl No</span>
                            <span className={styles.gameCompData}>TransactionID</span>
                            <span className={styles.gameCompData}>UserName</span>
                            <span className={styles.gameCompData}>Amount</span>
                        </div>
                        <table className={styles.historyTable}>
                            {
                                lastTransaction.map((e, index) => {
                                    return <LastTransactionComponent key={index} index={index} id={e.TransactionID} user={e.User} amount={e.Amount} />
                                })
                            }
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Admin
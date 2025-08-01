"use client"
import React, { useState, useEffect } from 'react'
import AdminSideBar from '../../../../../components/AdminSideBar'
import styles from '../../admin.module.css'
import { useParams, useSearchParams } from 'next/navigation';
import { GameLogComponent } from '../page'

function Games() {
    const params = useParams(); // for dynamic segments like [gameId]
    const searchParams = useSearchParams(); // for query string
    const gameName = params.games
    const [playerLength, setPlayerLength] = useState([2])

    const [gameLogs, setGameLogs] = useState([
        {
            gameID: '7627FGH',
            name: 'Ludo',
            players: 2,
            fee: 200,
            status: 'completed',
            createdAt: '27-07-2025 17:31:162'
        },
        {
            gameID: '9327UJG',
            name: 'Ludo',
            players: 2,
            fee: 200,
            status: 'completed',
            createdAt: '27-07-2025 17:01:122'
        },
        {
            gameID: '5578RWD',
            name: 'Ludo',
            players: 2,
            fee: 200,
            status: 'completed',
            createdAt: '27-07-2025 16:51:152'
        },
        {
            gameID: '3568UIE',
            name: 'Ludo',
            players: 2,
            fee: 200,
            status: 'completed',
            createdAt: '27-07-2025 16:47:190'
        },
        {
            gameID: '3928SKW',
            name: 'Ludo',
            players: 3,
            fee: 200,
            status: 'completed',
            createdAt: '27-07-2025 15:52:002'
        },
        {
            gameID: '3932SOW',
            name: 'Ludo',
            players: 3,
            fee: 200,
            status: 'completed',
            createdAt: '27-07-2025 15:42:102'
        },
        {
            gameID: '3968UTW',
            name: 'Ludo',
            players: 3,
            fee: 200,
            status: 'completed',
            createdAt: '27-07-2025 15:40:152'
        },
        {
            gameID: '3938YRW',
            name: 'Ludo',
            players: 4,
            fee: 100,
            status: 'completed',
            createdAt: '27-07-2025 14:32:189'
        },
    ])

    const playerLengthChange = (e) => {
        const parsed = JSON.parse(e.target.value);
        setPlayerLength(parsed);
    };


    return (
        <div className={styles.mainDiv}>
            <AdminSideBar page={"game"} />
            <div className={styles.adminMainContent}>
                <h2>{gameName}</h2>
                <div className={styles.bigContainer}>
                    <h3>Game Logs</h3>
                    <div className={styles.gameLogContainer}>
                        <table className={styles.gameLogTable}>
                            <thead>
                                <tr>
                                    <th>Sl</th>
                                    <th>GameID</th>
                                    <th>Type</th>
                                    <th>Players</th>
                                    <th>Entry Fee</th>
                                    <th>Status</th>
                                    <th>Date-Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    gameLogs.map((e, index) => {
                                        return <GameLogComponent key={index} sl={index} id={e.gameID} name={e.name} players={e.players} fee={e.fee} status={e.status} dateTime={e.createdAt} />
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className={styles.bigContainer}>
                    <h3>Game Settings</h3>
                    <div className={styles.gameSettings}>
                        <div className={styles.inputListGameSet}>
                            <div>
                                <p>No. of players:</p>
                                <select value={JSON.stringify(playerLength)} onChange={(e) => playerLengthChange(e)}>
                                    <option value={JSON.stringify([2])}>2</option>
                                    <option value={JSON.stringify([2, 3, 4])}>2,3,4</option>
                                    <option value={JSON.stringify([2, 4])}>2,4</option>
                                </select>

                            </div>
                            <div>
                                <p>No. of Turns:</p>
                                <input placeholder='Enter No.of Turns' type='Number' />
                                <button>Save</button>
                            </div>
                        </div>
                        <div className={styles.rewardGameSet}>
                            <h3>Reward Split</h3>
                            <div className={styles.rewardSplitDiv}>
                                {
                                    playerLength.map((e, index) => {
                                        return <div>
                                            <p>{`For ${e} players:`}</p>
                                            <input type="number" placeholder='Type reward in percent' />
                                        </div>
                                    })
                                }
                                <button>Save</button>
                            </div>
                        </div>
                    </div>
                </div>
                 <div className={styles.bigContainer}>
                    <h3>Arena Settings</h3>
                </div>
            </div>
        </div>
    )
}

export default Games
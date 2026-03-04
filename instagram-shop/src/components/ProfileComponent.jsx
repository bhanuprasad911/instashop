import React from 'react'
import style from '../styles/profileComponent.module.css'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router'

function ProfileComponent() {
    const { logout, user } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout();
        navigate('/');
    }

    // Safety check in case user is null
    if (!user) return null;

    return (
        <div className={style.main}>
            <div className={style.arrow}></div>
            <div className={style.info}>
                <span className={style.label}>Logged in as</span>
                <p className={style.username}>@{user.username}</p>
            </div>
            <button className={style.logoutBtn} onClick={handleLogout}>
                Log Out
            </button>
        </div>
    )
}

export default ProfileComponent
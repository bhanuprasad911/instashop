import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router';

function LoginComponent() {
    const { login, error } = useAuth();
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {
        const response = await fetch('https://picture-cork-door-certified.trycloudflare.com/api/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        const data = await response.json();
        login(data.serverMessage);
        if (data.serverMessage) navigate('/home');
    };

    return (
        <div style={styles.loginPage}>
            <div style={styles.loginCard}>
            {error && <p style={{color:'red'}}>incorrect username or password</p>}
                <h1 style={styles.brandLogo}>Insta-Shop</h1>
                <div style={styles.formGroup}>
                    <input 
                        style={styles.input} 
                        type="text" 
                        placeholder="Phone number, username, or email" 
                        value={username} 
                        onChange={(e) => setUsername(e.target.value)} 
                    />
                    <input 
                        style={styles.input} 
                        type="password" 
                        placeholder="Password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                    />
                    <button style={styles.loginBtn} onClick={handleLogin}>Log In</button>
                </div>
                <div style={styles.divider}>
                </div>
            </div>
        </div>
    );
}

const styles = {
    loginPage: {
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        minHeight: '100vh', backgroundColor: '#fafafa', padding: '20px'
    },
    loginCard: {
        backgroundColor: '#fff', border: '1px solid #dbdbdb',
        padding: '40px', width: '100%', maxWidth: '350px',
        textAlign: 'center', borderRadius: '1px'
    },
    brandLogo: { fontFamily: "'Grand Hotel', cursive", fontSize: '3rem', marginBottom: '30px' },
    formGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
    input: {
        padding: '10px', fontSize: '12px', backgroundColor: '#fafafa',
        border: '1px solid #dbdbdb', borderRadius: '3px'
    },
   loginBtn: {
    // Corrected: Use backgroundImage and wrap the value in quotes
    backgroundImage: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '8px', 
    padding: '10px 20px', 
    fontWeight: '600',
    marginTop: '15px', 
    cursor: 'pointer',
    width: '100%', // Makes it fill the mobile screen width
    fontSize: '14px',
    transition: 'opacity 0.2s ease', // Smooth feel when clicking
},
    divider: { display: 'flex', alignItems: 'center', margin: '20px 0' },
    line: { flex: 1, height: '1px', backgroundColor: '#dbdbdb' },
    orText: { margin: '0 15px', color: '#8e8e8e', fontSize: '13px', fontWeight: '600' },
    forgotPass: { color: '#00376b', fontSize: '12px', marginTop: '15px', cursor: 'pointer' }
};

export default LoginComponent;
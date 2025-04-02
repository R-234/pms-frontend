import React, { useEffect, useState } from 'react';

export default function Profile() {
    const [userData, setUserData] = useState({});

    // Fetch user data from localStorage
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUserData(JSON.parse(storedUser)); // Parse and set user data
        }
    }, []);

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h1 style={styles.title}>Welcome, {userData.name || "User"}</h1>
                <p style={styles.subtitle}>Here is your Profile information:</p>
                <div style={styles.infoContainer}>
                    <div style={styles.infoRow}>
                        <span style={styles.label}>Email:</span>
                        <span style={styles.value}>{userData.email || "Not Provided"}</span>
                    </div>
                    <div style={styles.infoRow}>
                        <span style={styles.label}>Designation:</span>
                        <span style={styles.value}>{userData.designation || "Not Provided"}</span>
                    </div>
                    <div style={styles.infoRow}>
                        <span style={styles.label}>Company:</span>
                        <span style={styles.value}>{userData.company_name || "Not Provided"}</span>
                    </div>
                    <div style={styles.infoRow}>
                        <span style={styles.label}>Phone:</span>
                        <span style={styles.value}>{userData.phone || "Not Provided"}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    container: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        // height: '100vh',
        // backgroundColor: '#f5f5f5',
        padding: '20px',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
        width: '400px',
        padding: '20px',
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif',
    },
    title: {
        fontSize: '24px',
        color: '#333',
        marginBottom: '10px',
    },
    subtitle: {
        fontSize: '16px',
        color: '#777',
        marginBottom: '20px',
    },
    infoContainer: {
        marginTop: '20px',
        textAlign: 'left',
    },
    infoRow: {
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: '10px',
        padding: '10px',
        borderBottom: '1px solid #eee',
    },
    label: {
        fontWeight: 'bold',
        color: '#555',
    },
    value: {
        color: '#333',
    },
};

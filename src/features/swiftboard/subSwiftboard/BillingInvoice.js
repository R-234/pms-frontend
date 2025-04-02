

import React from 'react';
import { Link } from 'react-router-dom';

const BillingInvoice = () => {
    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>Oops!</h1>
            <p style={styles.message}>
                Something went wrong, and we're working on fixing it. Please try again later.
            </p>
            <p style={styles.subMessage}>
                If the issue persists, feel free to contact our support team.
            </p>
            <Link to="/" style={styles.link}>
                Go Back to Home
            </Link>
        </div>
    );
};

const styles = {
    container: {
        textAlign: 'center',
        padding: '50px',
    },
    heading: {
        fontSize: '64px',
        color: '#ff6f61',
    },
    message: {
        fontSize: '20px',
        color: '#333',
        margin: '20px 0',
    },
    subMessage: {
        fontSize: '16px',
        color: '#555',
    },
    link: {
        fontSize: '18px',
        color: '#007bff',
        textDecoration: 'none',
        marginTop: '20px',
        display: 'inline-block',
    },
};

export default BillingInvoice;


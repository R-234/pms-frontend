import React from 'react';
import { Navigate } from 'react-router-dom';

// A wrapper for protected routes
const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('token'); // Get token from localStorage

    // If a token exists, render the child components (protected route)
    return token ? children : <Navigate to="/login" />;
};

export default PrivateRoute;

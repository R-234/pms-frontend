import React, { useState, useEffect } from "react";
import "./Alert.css"; // Add styles for animation

const AnimatedAlert = ({ message, onClose }) => {
    useEffect(() => {
        // Automatically close the alert after 5 seconds
        const timer = setTimeout(() => {
            onClose();
        }, 5000);

        return () => clearTimeout(timer); // Cleanup on component unmount
    }, [onClose]);

    return (
        <div className="animated-alert">
            <p>{message}</p>
        </div>
    );
};

const App = () => {
    const [alertMessage, setAlertMessage] = useState("");

    const showAlert = () => {
        setAlertMessage("Password Incorrect!");
    };

    return (
        <div>
            <button onClick={showAlert} style={styles.button}>
                Trigger Alert
            </button>
            {alertMessage && (
                <AnimatedAlert
                    message={alertMessage}
                    onClose={() => setAlertMessage("")}
                />
            )}
        </div>
    );
};

const styles = {
  
    button: {
        padding: "10px 20px",
        fontSize: "16px",
        cursor: "pointer",
        margin: "20px",
        border: "none",
        borderRadius: "4px",
        backgroundColor: "#007bff",
        color: "#fff",
    },
};

export default App;

import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import LoadingSpinner from "../../components/LoadingSpinner";

const ApproveUser = () => {
    const [status, setStatus] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [dataLoading, setDataLoading] = useState(true); // NEW: To prevent UI rendering until data is fetched
    const [admins, setAdmins] = useState([]);
    const [selectedAdmin, setSelectedAdmin] = useState("");
    const [userRole, setUserRole] = useState("");

    const location = useLocation();

    const getQueryParams = () => {
        const urlParams = new URLSearchParams(location.search);
        return { userId: urlParams.get("userId"), action: urlParams.get("action") };
    };

    const { userId, action } = getQueryParams();

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const response = await axios.get(`https://api.suryagroup.us/user-details`, {
                    params: { userId },
                });
                
                setUserRole(response.data.role);

                if (response.data.role === "client") {
                    const adminResponse = await axios.get(`https://api.suryagroup.us/admin-list`);
                    setAdmins(adminResponse.data.admins);
                }
            } catch (error) {
                console.error("Error fetching user details:", error);
                setStatus("Failed to fetch user data.");
            } finally {
                setDataLoading(false); // Set loading to false after fetching data
            }
        };

        fetchUserData();
    }, [userId]);

    const handleAssignAdmin = async () => {
        if (!selectedAdmin) {
            alert("Please select an admin.");
            return;
        }

        setIsLoading(true);
        try {
            await axios.post(`https://api.suryagroup.us/assign-admin`, {
                userId,
                adminId: selectedAdmin,
            });
            handleUserAction("approve");
            setStatus("Admin assigned successfully! Now you can approve the client.");
        } catch (error) {
            console.error("Error assigning admin:", error);
            setStatus("Failed to assign admin.");
        }
        setIsLoading(false);
    };

    const handleUserAction = async (action) => {
        if (!userId || !action) {
            setStatus("Invalid parameters. Please check the link.");
            return;
        }

        // if (userRole === "client" && action === "declined") {
        //     setStatus("Client already declined.");
        //     return;
        // }
        if (userRole === "client" && !selectedAdmin) {
            setStatus("Client already declined..");
            return;
        }

        setIsLoading(true);
        try {
            const response = await axios.get(`https://api.suryagroup.us/approve-user`, {
                params: { userId, action },
            });

            if (response.status === 200) {
                setStatus(response.data.message);
            } else {
                setStatus("An error occurred while processing the request.");
            }
        } catch (error) {
            console.error("Server Error:", error);
            setStatus("Server error. Please try again later.");
        } finally {
            setIsLoading(false);
        }
    };

    const buttonStyles = {
        margin: "10px",
        padding: "5px 35px",
        borderRadius: "5px",
        fontSize: "16px",
        cursor: "pointer",
    };

    const yesButtonStyles = {
        ...buttonStyles,
        backgroundColor: "green",
        color: "white",
        border: "none",
    };

    const noButtonStyles = {
        ...buttonStyles,
        backgroundColor: "red",
        color: "white",
        border: "none",
    };

    const approvCenter = {
        maxWidth: "600px",
        margin: "auto",
        background: "#f2f2f2",
        padding: "30px",
        boxShadow: "0px 10px 32px -19px black",
        borderRadius: "9px",
        marginTop: "50px",
        marginBottom: "50px",
    };

    const approveBtn = {
        color: "darkred",
        fontWeight: "700",
        marginBottom: "20px",
    };

    return (
        <section>
            <div className="main-width">
                <div style={approvCenter}>
                    <h1 style={approveBtn}>Confirm User Approval...</h1>

                    {dataLoading ? (
                        <LoadingSpinner message="Loading user details..." status="info" />
                    ) : (
                        <>
                        
                            {!status && !isLoading && (
                                <>
                                    {userRole === "client" && admins.length > 0 && action === 'approve' ? (
                                        <>
                                            <label>Select Admin for Client:</label>
                                            <select onChange={(e) => setSelectedAdmin(e.target.value)} value={selectedAdmin}>
                                                <option value="">Select Admin</option>
                                                {admins.map((admin) => (
                                                    <option key={admin._id} value={admin._id}>
                                                        {admin.firstName} {admin.lastName} ({admin.email})
                                                    </option>
                                                ))}
                                            </select>
                                            <button style={yesButtonStyles} onClick={handleAssignAdmin}>
                                                Assign Admin
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            Are you sure you want to <strong>{action}</strong>?
                                            <div>
                                                <button style={yesButtonStyles} onClick={() => handleUserAction(action)}>
                                                    Yes
                                                </button>
                                                <button style={noButtonStyles} onClick={() => setStatus("No changes made.")}>
                                                    No
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </>
                            )}

                            {isLoading && <LoadingSpinner message="Processing your request..." status="success" />}
                            {status && <p>{status}</p>}
                            {status && <Link to="/">Go To Home</Link>}
                        </>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ApproveUser;

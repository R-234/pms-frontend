import React, { useEffect, useState } from "react";
import axios from "axios";

const FileUpload = () => {
  const [userData, setUserData] = useState({});
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    duration: "",
    file: null,
  });
  const [message, setMessage] = useState("");

  // Load user data from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUserData(JSON.parse(storedUser));
    }
  }, []);

  // Handle text input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle file input changes
  const handleFileChange = (e) => {
    setFormData({ ...formData, file: e.target.files[0] });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Check if all fields are filled
    if (!formData.title || !formData.description || !formData.duration || !formData.file) {
      setMessage("Please fill in all fields and upload a file before submitting.");
      return;
    }

    // Show confirmation dialog
    if (!window.confirm("Are you sure you want to submit this project?")) {
      return;
    }
    const uploadData = new FormData();
    uploadData.append("file", formData.file);
    uploadData.append("title", formData.title);
    uploadData.append("description", formData.description);
    uploadData.append("duration", formData.duration);
    uploadData.append("userId", userData.id);

    try {
      const response = await axios.post("https://suryagroupbackend-production.up.railway.app/sendProject", uploadData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(response.data.message);
      setFormData({
        title: "",
        description: "",
        duration: "",
        file: null,
      });
    } catch (error) {
      console.error("Error uploading project:", error);
      setMessage("Failed to upload project. Please try again.");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Send Project</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Project Title */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Project Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter project title"
              style={styles.input}
              required
            />
          </div>

          {/* Project Description */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Project Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter project description"
              style={styles.textarea}
              required
            />
          </div>

          {/* Project Duration */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Duration of Project</label>
            <input
              type="text"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              placeholder="Enter duration (e.g., 3 months)"
              style={styles.input}
              required
            />
          </div>

          {/* File Upload */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Upload File</label>
            <input
              type="file"
              onChange={handleFileChange}
              style={styles.fileInput}
              required
            />
          </div>

          {/* Submit Button */}
          <button type="submit" style={styles.submitButton}>
            Send Project To Admin
          </button>
        </form>

        {/* Display Message */}
        {message && <p style={styles.message}>{message}</p>}
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    // height: "100vh",
    // backgroundColor: "#f5f5f5",
    padding: "20px",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.2)",
    width: "500px",
    padding: "20px",
  },
  title: {
    fontSize: "24px",
    marginBottom: "20px",
    textAlign: "center",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  inputGroup: {
    marginBottom: "15px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "bold",
    marginBottom: "5px",
    display: "block",
  },
  input: {
    width: "100%",
    padding: "10px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "1px solid #ddd",
    outline: "none",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    fontSize: "14px",
    borderRadius: "4px",
    border: "1px solid #ddd",
    outline: "none",
    resize: "none",
    height: "80px",
  },
  fileInput: {
    fontSize: "14px",
  },
  submitButton: {
    backgroundColor: "#4a90e2",
    color: "#fff",
    padding: "10px 15px",
    fontSize: "16px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    textAlign: "center",
  },
  message: {
    marginTop: "15px",
    fontSize: "14px",
    color: "#ff0000",
    textAlign: "center",
  },
};

export default FileUpload;

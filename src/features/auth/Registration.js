import { useState, useEffect   } from "react";
import { useAlert } from '../../context/AlertContext'

import axios from "axios";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAnglesLeft, faAnglesRight, faSpinner} from '@fortawesome/free-solid-svg-icons';

import img from "../../assets/images/register.png";
import "./../swiftboard/styles/RegistrationForm.css";
import { Link } from "react-router-dom";

const RegistrationForm = () => {
  const { showAlert } = useAlert();
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);  
  const [otpSentbtn, setOtpSentbtn] = useState("Send OTP");
  const [isDisabled, setIsDisabled] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [location, setLocation] = useState({ lat: null, lon: null });
  const [isCreatingAccount, setIsCreatingAccount] = useState(false);

  const [formData, setFormData] = useState({
    companyName: "",
    tradeOfWork: "",
    companyLogoURL: "",
    companyURL: "",
    socialMediaURL: "",
    country: "",
    city: "",
    firstName: "",
    lastName: "",
    phone: "",
    latitude: location.lat,
    longitude: location.lon,
    email: "",
    role: "",
    assignedAdmin: ""
  });
  
  
  const handleSendOtp = async () => {
    
    if (!formData.email) {
      showAlert({ type: 'warning', message: "Please enter an email address first." });
      return;
    }
  
    // Regular expression to validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
    if (!emailRegex.test(formData.email)) {
      showAlert({ type: 'warning', message: "Please enter a valid email address." });
      return;
    }
  
    setOtpSentbtn("Sending OTP...");
    setIsDisabled(true);
  
    try {
      const response = await axios.post("https://api.suryagroup.us/v1/user/send-registration-otp", { email: formData.email }, { headers: { "Content-Type": "application/json" } } );
  
      if (response.data.status) {
        setOtpSent(true);
        setOtpSentbtn("Get OTP");
        showAlert({ type: response.data.type, message: response.data.message });

  
        // Start 30-second countdown only after a successful OTP send
        setCountdown(30);
        const timer = setInterval(() => {
          setCountdown((prev) => {
            if (prev <= 1) {
              clearInterval(timer);
              setOtpSentbtn("Resend OTP");
              setIsDisabled(false);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else {
        showAlert({ type: response.data.type, message: response.data.message });
      }
    } catch (error) {
      showAlert({ type: 'error', message: error });
      
      setOtpSentbtn("Get OTP");
      setIsDisabled(false);
    }
  };


  const handleChange = (e) => {
    const { name, value } = e.target;

    // URL validation regex
    const urlPattern = /^(https?:\/\/)?([\w-]+(\.[\w-]+)+\.?(:\d+)?(\/.*)?)?$/;

    setFormData((prevData) => ({
        ...prevData,
        [name]: name === "companyURL" 
            ? (value === "" || urlPattern.test(value) ? value : "") 
            : value,
    }));


  };
  
  const nextStep = () => {    

    if (step === 2) {
      if (formData.role === "admin") {
        formData.companyName = "Surya Group";
      }
      
      const requiredFieldsStep1 = [
        formData.companyName,
        formData.businessType,
        formData.city,
        formData.country,
      ];
      
      if (formData.role !== "admin") {
        requiredFieldsStep1.push(formData.tradeOfWork);
      }
      if (requiredFieldsStep1.some((field) => field === "")) {
        showAlert({ type: 'error', message: "Please fill all the required fields in Business Details." });
        return;
      }
    }
   
    // If all fields are valid, move to the next step
    setStep((prevStep) => prevStep + 1);
  };
  

  const prevStep = () => setStep((prevStep) => prevStep - 1);




  const handleSubmit = async (e) => {
    e.preventDefault();
    
    formData.latitude = location.lat
    formData.longitude = location.lon    
  
    // Validate Required Fields
    const requiredFields = ["firstName", "email", ];
    const emptyFields = requiredFields.filter((field) => !formData[field]);
  
    if (emptyFields.length > 0) {
      showAlert({ type: 'error', message: "Please fill all the required fields in Personal Information." });
      return;
    }

    if (formData.phone && String(formData.phone).length < 6 && String(formData.phone).length >= 1) {
      showAlert({ type: 'error', message: 'Enter valid phone no'});
      return;
    }    
    
    const userRegistrationData = Object.fromEntries(
      Object.entries(formData).filter(([_, value]) => value !== "")
  );
    
  
  try {
    setIsCreatingAccount(true)
    const otpResponse = await axios.post("https://api.suryagroup.us/v1/user/get-login-token", {
        email: userRegistrationData.email,
        otp,
    },
    { headers: { "Content-Type": "application/json" } } 
  );

    if (!otpResponse.data.status) {
        alert(otpResponse.data.message || "OTP verification failed. Please try again.");
        return;
    }

    try {
        await axios.post("https://api.suryagroup.us/v1/user/register", userRegistrationData,  { headers: { "Content-Type": "application/json" } } );
        alert("Registration successful! Check username and password on your registered email.");
        window.location.reload();
    } catch (error) {
        if (error.response) {
            if (error.response.status === 403) {
                alert("Employee already exists with this email. Use another one.");
                window.location.reload();
                return;
            } else if (error.response.status === 400) {
                alert("Invalid input. Please check your details and try again.");
                return;
            } else {
                alert(error.response.data?.message || "An unexpected server error occurred. Please try again.");
            }
        } else {
            console.error("Error registering user:", error);
            alert("A network error occurred. Please try again.");
        }
    }
    } catch (error) {
        if (error.response) {
            alert(error.response.data?.message || "Server error. Please try again.");
        } else if (error.request) {
            alert("No response from server. Please check your internet connection.");
        } else {
            console.error("Error verifying OTP:", error);
            alert("An unexpected error occurred. Please try again.");
        }
    }finally{
      setIsCreatingAccount(false)
    }

  };
  
  
  useEffect(() => {
    if ("geolocation" in navigator) {
      
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lon: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Error fetching location:", error);
        }
      );
    }
  }, []);



  
  return (
    <section>
      <div className="main-width">
        <div>
          <h1 className="heading-reg green-line">Registration Portal</h1>
          {/* <h4>Construction Estimating Solution!</h4> */}
        </div>
        <div className="register-main">
          <div>
            <img src={img} className="register_img" alt="Register" />
          </div>
          <form className= "reg-form" onSubmit={handleSubmit}>
            {step === 1 && (
              <div>
                <h2>Step 1: Select Category</h2>
                <div className="category-selection-container">
                  <p className="notice">
                  Please enter your company information correctly during registration. If the provided company details are invalid, you will not be approved.
                  </p>
                  <p className="instruction">
                    You have a choice to Register for Client, Admin or Employee. Please note that you can register with us under only one category, and registering in the incorrect category may lead to repeating the entire registration process.
                  </p>
                  
                  <div className="categories">
                  <div className="selection-ctg" onClick={() => {setFormData({ ...formData, role: "client" }); nextStep(); }}>
                    <div className="category">
                      <div className="category-icon">Client</div>
                      <img src="https://imageio.forbes.com/specials-images/imageserve/619167095/0x0.jpg?format=jpg&height=900&width=1600&fit=bounds" alt="Information Technology" className="category-image" />
                      <div className="category-info">Register as a client to assign projects with employees seamlessly.</div>
                    </div>
                  </div>

                    <div className="selection-ctg" onClick={() => {setFormData({ ...formData, role: "admin" }); nextStep(); }}>
                      <div className="category">
                        <div className="category-icon">Admin</div>
                        <img src="https://wallpapercave.com/wp/wp8718073.jpg" alt="Business Process Services" className="category-image" />
                        <div className="category-info">Register as an admin to manage and oversee projects and employees efficiently.</div>
                      </div>
                    </div>
                    
                    <div id="pending-work" className="selection-ctg" onClick={() => {setFormData({ ...formData, role: "employee" }); nextStep(); }}>
                      <div className="category">
                        <div className="category-icon">Employee</div>
                        <img src="https://t4.ftcdn.net/jpg/02/55/77/03/360_F_255770374_rbmJO9gkkIhMBcyVPc3iW016BCLDvcWc.jpg" alt="Business Process Services" className="category-image" />
                        <div className="category-info">Register as an employee to work on projects assigned by the admin and contribute to project completion.</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {step === 2 && (
              <div>
                {formData.role === "client"?(
                  <h2 style={{color: "green"}}>Step 2: Client Business Details</h2>
                ):(
                  <h2 style={{color: "green"}}>Step 2: Admin Business Details</h2>
                )}
                <p className="notice">Note: Please provide accurate company details during registration, including name, business type, and location, to ensure seamless account approval.</p>
                <div className="reg-box">
                    <div className = "reg-field">
                      <label className = "require" >Company Name </label>
                      <input className = "reg-input"
                        type="text"
                        name="companyName"
                        value={
                          formData.role === "admin" ? "Surya Group" : formData.companyName
                        }
                        readOnly={formData.role === "admin"} // Make the field read-only if the role is admin
                        required={formData.role !== "admin"}
                        onChange={handleChange}
                        style={{
                          color: formData.role === "admin" ? "#616261" : "black", // Set text color conditionally
                        }}
                      />
                    </div>
                    
                    {/* <div className = "reg-field">
                      <label className = "require" >Business Type </label>
                      <input className = "reg-input"
                        type="text"
                        required
                        name="businessType"
                        value={formData.businessType}
                        onChange={handleChange}
                      />
                    </div> */}

                    

                    
                    {formData.role!== "admin" && (
                      <div className = "reg-field">
                        <label className = "require" >Trade of Work </label>
                        <select className = "reg-input"
                          name="tradeOfWork"
                          required={formData.role !== "admin"}
                          value={formData.tradeOfWork}
                          onChange={handleChange}
                        >
                          <option value="">--Select trade of Work --</option>
                          <option value="General Contractor">General Contractor</option>
                          <option value="Painting Contractor">Painting Contractor</option>
                          <option value="Siding Contractor">Siding Contractor</option>
                          <option value="Flooring Contractor ">Flooring Contractor </option>
                          <option value="Framing Contractor ">Framing Contractor </option>
                          <option value="Roofing Contractor ">Roofing Contractor </option>
                          <option value="Concrete masonry work">Concrete masonry work</option>
                          <option value="Electrical Contractor ">Electrical Contractor </option>
                          <option value="MEP Contractor  ">MEP Contractor  </option>
                          <option value="Wholesale Building Material  ">Wholesale Building Material</option>
                          <option value="Other"> Other </option>
                        </select>
                    </div>
                    )}

                    {formData.role !== "admin" && (
                      <div className="reg-field">
                        <label>Company Website Link (Optional)</label>
                        <input
                          className="reg-input"
                          type="text"
                          name="companyURL"
                          value={formData.companyURL}
                          onChange={handleChange}
                          placeholder="Paste Company Url"
                        />
                      </div>
                    )}
                    


                    {formData.role !== "admin" && (
                      <div className="reg-field">
                        <label>Refrence No (Optional)</label>
                        <input
                          className="reg-input"
                          type="text"
                          name="assignedAdmin"
                          value={formData.assignedAdmin}
                          onChange={handleChange}
                        />
                      </div>
                    )}    

                    <div className = "reg-field">
                      <label className = "require" >City </label>
                      <input className = "reg-input"
                        type="text"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleChange}
                      />
                    </div>

                    <div className = "reg-field">
                      <label className = "require" >Country </label>
                      
                      <select className = "reg-input"
                        name="country"
                        required
                        value={formData.country}
                        onChange={handleChange}
                      >
                        <option value="">--Select a country--</option>
                        <option value="Australia">Australia</option>
                        <option value="Canada">Canada</option>
                        <option value="India">India</option>
                        <option value="Pakistan">Pakistan</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="United States">United States</option>
                      </select>
                    </div>
                  </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h2>Step 3: Personal Information</h2>
                <p className="notice">Enter your personal information carefully, including name, phone, email, and password, ensuring all details are accurate for account setup.</p>

                <div className="reg-box">
                    <div className = "reg-field">
                      <label className = "require">First Name </label>
                      <input className = "reg-input"
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                      />
                    </div>

                    <div className = "reg-field">
                      <label  >Last Name (Optional)</label>
                      <input className = "reg-input"
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                      />
                    </div>

                    <div className = "reg-field">
                      <label  >Phone (Optional)</label>
                      <input className = "reg-input"
                        type="number"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className = "reg-field">
                      <label className = "require" >User Email </label>
                      <input className = "reg-input"
                        type="email"
                        required
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                      />
                      <button
                        className="cmn-btn cmn-btn-light-fill auth-btn"
                        type="button"
                        onClick={handleSendOtp}
                        disabled={isDisabled || countdown > 0} // 👈 disables both while sending & during countdown
                        style={{
                          opacity: isDisabled || countdown > 0 ? 0.6 : 1,
                          cursor: isDisabled || countdown > 0 ? 'not-allowed' : 'pointer'
                        }}
                        >
                        {isDisabled && countdown > 0
                          ? `Resend OTP in ${countdown}s`
                          : 'Resend OTP'}
                        </button>

                      {/* <button className="cmn-btn cmn-btn-light-fill auth-btn" type="button" onClick={handleSendOtp} disabled={isDisabled}>{isDisabled && countdown > 0 ? `Resend OTP in ${countdown}s` : otpSentbtn}</button> */}
                    </div>

                    {otpSent && (
                      <>
                    <div className = "reg-field">
                        <label className = "require">Enter OTP:</label>
                        <input className = "reg-input"
                        type="number"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        required
                      />
                    </div>

                    </>
                )}

                    
                  </div>
              </div>
            )}
            <div className="reg-sub">

            <div className="reg-group-btn">
                

                {/* Step 2: Show Back and Next buttons */}
                {step === 2 && (
                  <>
                    <button type="button" className="reg-btn" onClick={prevStep}>
                      <FontAwesomeIcon icon={faAnglesLeft} /> Back
                    </button>
                    <button type="button" className="reg-btn" onClick={nextStep}>
                      Next <FontAwesomeIcon icon={faAnglesRight} />
                    </button>
                  </>
                )}

                {/* Step 3: Show Back and Create Account buttons */}
                {step === 3 && (
                  
                      <>
                      <button type="button" className="reg-btn" onClick={prevStep}>
                      <FontAwesomeIcon icon={faAnglesLeft} /> Back
                      </button>

                      {isCreatingAccount ? (
                        <button type="submit" disabled onClick={handleSubmit} className="reg-btn">
                            Creating <FontAwesomeIcon icon={faSpinner} spinPulse />
                        </button>

                      ):(

                        <button type="submit" onClick={handleSubmit} className="reg-btn">
                            Create Account
                        </button>
                      )}

                      </>
                   
                )}
              </div>
              

            </div>
            <div>
              <span>Already have an account? <Link to='/login'>Log in</Link> </span>
            </div>
          </form>
        </div>
          
      </div>
    </section>
  );
};

export default RegistrationForm;

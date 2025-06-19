

// src/components/Login.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; // if using react-router
import ReactPlayer from 'react-player';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleXmark, faUser, faSpinner, faXmark, faLockOpen, faArrowRightLong} from '@fortawesome/free-solid-svg-icons';


import loginimg from "../../assets/images/loginimg.png"

import "../../styles/Login.css"
import LoadingSpinner from '../../components/LoadingSpinner';
const Login = () => {
 

  const [email, setEmail] = useState('');
  const [resetEmail, setResetEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loginAlert, setLoginAlert] = useState("")
  const [loading, setLoading] = useState(false);
  const [resetPass,setResetPass] = useState(false);
  const [otp, setOtp] = useState("");
  const [isOtpSent, setOtpSent] = useState(false);
  const [otpbtnvalue, setOtpbtnvalue] = useState('Send Code');


    
    const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true); // Show spinner while request is processing
      try {
          const response = await axios.post(
              "https://api.suryagroup.us/login",
              { email, password },
              { withCredentials: true } // Allows cookies to be sent
          );

          if (response.data.token) {
            localStorage.setItem("authToken", response.data.token); // Store token manually
        }
  
          window.location.href = response.data.redirectURL;
  
      } catch (error) {
          if (error.response) {
              const message = error.response.data.message || "Login failed. Please try again.";
              setLoginAlert(message)
              // alert(message)
             
          } else if (error.request) {
            setLoginAlert("Network problem: Please check your connection and try again.")
            
          }else {
            setLoginAlert("Login error: We are fixing server problem please login again an hour")
          }
      }finally {
        setLoading(false); // Hide the spinner once done
        setEmail(''); 
        setPassword('');
    }
  };

  const reqOtpPassword = async(e) => {
    e.preventDefault();
    try{
      setOtpbtnvalue('Sending...')
      const response = await axios.post("https://api.suryagroup.us/sendResetOtp",  { email: resetEmail });
      if (response.data.success) {        
        setOtpSent(true);   
        }
    }catch(error){
      if(error.response){
        alert(error.response.data.message)
      }else{
        alert("Error sending OTP:", error);
      }
      setOtpbtnvalue('Send Code')
      
  }

}
const handleResetPassword = async(e) => {
  e.preventDefault();
  try {
    const verifyResponse  = await axios.post("https://api.suryagroup.us/verify-otp", { email:resetEmail, otp });
    if (verifyResponse.data.success) {


      try{        
        const resetResponse = await axios.post("https://api.suryagroup.us/resetPassword", { email:resetEmail, newPassword });
        if (resetResponse.data.success) {
          alert(resetResponse.data.message)
          setOtpSent(false)
          setNewPassword('')
          setOtp('')
          toggleUnblur()
        }
      } catch{
        alert('server not responsed')
      }   
     

      
    } 
  } catch (error) {
    if(error.response){
      alert(error.response.data.message)
    }else{
      alert("Error verifying OTP:", error);
    }

  
}}






  const toggleOpenLogin = () => {
    const blurItem = document.querySelector('.login-menu')
    const loginItem = document.querySelector('.login-popup')
    blurItem.classList.toggle('blurred');
    loginItem.classList.toggle('showing')
  }
  const toggleUnblur = () => {
    setOtpbtnvalue('Send Code')
    setResetEmail('')
    const blurItem = document.querySelector('.login-menu')
    const loginItem = document.querySelector('.login-popup')
    blurItem.classList.remove('blurred');
    loginItem.classList.remove('showing')
    setTimeout(()=> {
      setResetPass(false)
      setOtpSent(false)
    }, 500)

  }




   // Automatically clear the alert after 3 seconds
   useEffect(() => {
    if (loginAlert) {
        const timer = setTimeout(() => {
            setLoginAlert(""); // Clear the alert after 3 seconds
        }, 5000);

        // Clean up the timer on component unmount
        return () => clearTimeout(timer);
    }
}, [loginAlert]);
    
  return (

      <section>
        <div >    
        <div className='login-popup'>        
          <div>
            {/* <span className='snap' onClick={toggleUnblur}>X</span> */}
            <FontAwesomeIcon className='snap' onClick={toggleUnblur} icon={faXmark} />
          </div>
          
          
              <div className='login-item'>
                <div  className='login-vactorimg'>
                  <img src={loginimg} width="250px" alt="" />
                </div>


                {resetPass ? (
                  <>
                       <div style={{margin: "10px", width: "380px"}}>                 
                     
                         <div id='img-sec'>
                         <FontAwesomeIcon icon={faLockOpen} /><h2 >Forgot Password ?</h2>
                         </div>
                          <p style={{fontSize: "13px", color: "gray"}}>Enter your email address to receive a code to reset your password.</p>
                         

                         {isOtpSent ? (
                           <>
                             <form onSubmit={handleResetPassword}>
                              <div className='form-sub-ele'>
                                <label htmlFor='newPassword' >Create New Password</label>
                                <input 
                                type="password" 
                                name="newPassword"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required />

                                <label htmlFor='code' >Verification Code</label>
                                <input 
                                  type="number" 
                                  name="code" 
                                  value={otp}
                                  onChange={(e) => setOtp(e.target.value)}
                                  required />

                              </div>
                              <div id='login-btn-out'>
                                <button onClick={(e) => {
                                  if (!/^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/.test(newPassword)) {
                                    e.preventDefault();
                                    alert("Please make a strong password (at least 6 characters including an uppercase letter, a number, and a special character).");
                                  }
                                }} id='btn-size' className="cmn-btn cmn-btn-light-fill" type='submit'>Reset</button>
                              </div>
                             
                           </form>
                           </>
                         ):(
                           <>
                             <form onSubmit={reqOtpPassword}>
                             <div className='form-sub-ele'>
                               
                               <input 
                                 value={resetEmail}
                                 onChange={(e) => setResetEmail(e.target.value)}
                                 type="email"
                                 placeholder='Email'
                                 required 
                               />
                             </div>
                             <div id='login-btn-out'>
                               <button id='btn-size' className="cmn-btn cmn-btn-light-fill" disabled = {otpbtnvalue === 'Sending'} type='submit'>{otpbtnvalue}</button>
                             </div>
                             
                           </form>
                           </>
                         )}
                         
                        </div>
                  
                  </>
                ):(
                  <>
                    <div id='login-popup-right' style={{width: '100%'}}>                
                      <div id='img-sec'>
                      <FontAwesomeIcon style={{marginBottom: "6px"}} icon={faUser} />
                      </div>
                      {/* <h2 >Login to Swift Board</h2> */}
                      <h2 >Welcome to Swift Board</h2>
                      
                      <form onSubmit={handleSubmit}>
                        <div className='form-sub-ele'>
                          <label>Username</label>
                          <input 
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                          />
                        </div>
                        <div className='form-sub-ele'>
                          <label>Password</label>
                          <input
                            type='password'
                            name='password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)} 
                            required
                          />
                        </div >
                        <div className ='form-sub-ele'><Link onClick={()=>(setResetPass(true))}  to="#!" className='rmv-decoration'>Forgot password?</Link></div>
                        <div id='login-btn-out'>
                          <button style={{border: 'none'}} className='cmn-btn cmn-btn-light-fill' type='submit'>
                            {loading? (
                              <>
                              <FontAwesomeIcon icon={faSpinner} spinPulse /> Loging In...
                              </>
                            ):(<span>Log In</span>)}
                          </button>
                        </div>
                        <div className='form-sub-ele'>
                          <p>Don't have an account? <Link to="/registration" className='rmv-decoration'>Register!</Link></p>
                        </div>
                      </form>
                    </div>
           
                  </>
                )}
              
              
              
              </div>

          </div>





 {/* <div className='login-popup'>
        
          <div>
            <span className='snap' onClick={toggleUnblur}>X</span>
          </div>
          {loading ? (
                <LoadingSpinner message="Authenticating, please wait..." status='success' />
                ) : (
              <div className='login-item'>
                <div id='img-sec'>
                  <img className='login-img' src = {logo} alt="" />
                </div>
                <h2 >Login to Swift Board</h2>
                
                <form onSubmit={handleSubmit}>
                  <div className='form-sub-ele'>
                    <label>Username</label>
                    <input 
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)} 
                      required 
                    />
                  </div>
                  <div className='form-sub-ele'>
                    <label>Password</label>
                    <input
                      type='password'
                      value={password}
                      onChange={(e) => setPassword(e.target.value)} 
                      required
                    />
                  </div >
                  <div className ='form-sub-ele'><Link to="/" className='rmv-decoration'>Forgot password?</Link></div>
                  <div id='login-btn-out'>
                    <button className='cmn-btn cmn-btn-dark' type='submit'>Log In</button>
                  </div>
                  <div className='form-sub-ele'>
                    <p>Don't have an account? <Link to="/registration" className='rmv-decoration'>Register!</Link></p>
                  </div>
                </form>
              </div>
                )}
            </div> */}




          <div className='login-menu'> 
            <div className='login-content'>
              <div id='login-list'>
                <h1>Track Your Projects with Confidence!</h1>
                <p>Gain full control your projects with Surya Group's secure <strong>Swift</strong>  software. Each client has a dedicated profile to access real- time updates, monitor project status, and receive instant bid submission notifications. Stay informed and make smarter decisions with ease!
                </p>
                <div>
                  <Link className='cmn-btn cmn-btn-light-fill' onClick={toggleOpenLogin} to = "#!">Login</Link>
                  <Link className='cmn-btn cmn-btn-dark pulse-dart' to = "/registration">Register <FontAwesomeIcon icon={faArrowRightLong} /></Link>
                </div>
              </div>
            </div>
            <div id='loginpage-video' className='login-content'>
              {/* <video className="responsive-video" autoPlay muted loop > 
                <source src={video} type="video/mp4"/>
              </video> */}
              <ReactPlayer className="responsive-video" url="https://youtu.be/sYZktYkx68c?si=Fy1Zj-i3Qnb30w1Z" autoPlay  loop />
            </div>


            {loginAlert && (
                  <div className='alert-info'>
                    <FontAwesomeIcon style={{marginRight:"15px"}} icon={faCircleXmark} />
                      {loginAlert}
                      <div className='alert-bar'></div>
                  </div>
              )}
          

           


          </div>
        </div>
      </section>
   
  );
};

export default Login;

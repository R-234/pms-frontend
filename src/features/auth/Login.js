import React, { useState, useEffect } from 'react';
import { useAlert } from '../../context/AlertContext'
import { suryaGroupApi } from "../api/suryaGroupApi";
import { Link } from 'react-router-dom'; // if using react-router
import ReactPlayer from 'react-player';
import Loader from '../components/Loader.js';
import textLogo from '../../../src/assets/images/logo_sg.jpg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faXmark, faArrowRightLong } from '@fortawesome/free-solid-svg-icons';


import loginimg from "../../assets/images/loginimg.png"
import "../../styles/Login.css"

const Login = () => {
  const { showAlert } = useAlert();
  const [email, setEmail] = useState('');
  const [resetEmail, setResetEmail] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetPass, setResetPass] = useState(false);
  const [withOtpLogin, setWithOtpLogin] = useState(false);
  const [otp, setOtp] = useState("");
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [otpbtnvalue, setOtpbtnvalue] = useState('Send Code');


  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true); // Show spinner while request is processing
    try {
      const payload = { email, password }
      const response = await suryaGroupApi.login(payload)


      if (response.data.token) {
        showAlert({ type: 'success', message: "Login Successfully! Redirecting to swiftboard" });
        localStorage.setItem("authToken", response.data.token); // Store token manually
      }

      window.location.href = response.data.redirectURL;

    } catch (error) {
      if (error.response) {
        const message = error.response.data.message || "Login failed. Please try again.";
        const type = error.response.data.type || "error";
        showAlert({ type, message });
        // alert(message)

      } else if (error.request) {
        showAlert({ type: 'warning', message: "Network problem: Please check your connection and try again." });

      } else {
        showAlert({ type: 'error', message: "Login error: We are fixing server problem please login again an hour" });
      }
    } finally {
      setLoading(false);
    }
  };

  const reqOtpPassword = async (e) => {
    e.preventDefault();
    try {
      setOtpbtnvalue('Sending...')
      const payload = { email: resetEmail }
      const response = await suryaGroupApi.getResetOtp(payload)
      if (response.data.status) {
        setIsOtpSent(true);
        setOtpbtnvalue('Send Code')
        showAlert({ type: response.data.type, message: response.data.message });
      }
    } catch (error) {
      if (error.response) {
        showAlert({ type: error.response.data.type, message: error.response.data.message });
      } else {
        showAlert({ type: 'error', message: 'Error sending OTP' });
      }
      setOtpbtnvalue('Send Code')
    }
  }


  const reqLoginOtp = async (e) => {
    e.preventDefault();
    try {
      setOtpbtnvalue('Sending...')
      const payload = { email_login: loginEmail }
      const response = await suryaGroupApi.getOtp(payload);//api for otp
      if (response.data.status) {
        showAlert({ type: response.data.type, message: response.data.message });
        setIsOtpSent(true);
        setOtpbtnvalue('Send Code')
      }

    } catch (error) {
      if (error.response) {
        showAlert({ type: error.response.data.type, message: error.response.data.message });
      } else {
        showAlert({ type: 'error', message: 'Error sending OTP' });
      }
      setOtpbtnvalue('Send Code')
    }
  }

  const handleResetPassword = async (e) => {
    e.preventDefault();
    try {
      const payload = { email: resetEmail, otp }
      const verifyResponse = await suryaGroupApi.verifyResetOtp(payload)
      if (verifyResponse.data.status) {
        try {
          const payload = { email: resetEmail, newPassword }
          const resetResponse = await suryaGroupApi.passwordReset(payload)
          if (resetResponse.data.status) {
            showAlert({ type: resetResponse.data.type, message: resetResponse.data.message });
            setIsOtpSent(false)
            setNewPassword('')
            setOtp('')
            toggleUnblur()
          }
        } catch {
          showAlert({ type: 'error', message: 'server not responsed' });
        }

      }
    } catch (error) {
      if (error.response) {
        showAlert({ type: error.response.data.type, message: error.response.data.message });
      } else {
        showAlert({ type: 'error', message: 'Error verifying OTP' });
      }
    }
  }

  const handleLoginWithOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = { email: loginEmail, otp }
      const response = await suryaGroupApi.veirfyLoginOtp(payload)
      if (response.data.status) {


        try {
          const login_payload = { email: loginEmail, otpToken: response.data.otpToken }
          const loginResponse = await suryaGroupApi.loginByOtp(login_payload)
          if (loginResponse.data.token) {
            showAlert({ type: 'success', message: "Login Successfully! Redirecting to swiftboard" });
            localStorage.setItem("authToken", loginResponse.data.token); // Store token manually
          }

          window.location.href = loginResponse.data.redirectURL;

        } catch {
          showAlert({ success: true, type: 'error', message: 'server not responsed' });
        }

      }
    } catch (error) {
      if (error.response) {
        showAlert({ type: error.response.data.type, message: error.response.data.message });
      } else {
        showAlert({ type: 'error', message: 'Error verifying OTP' });
      }
    } finally {
      setLoading(false);
    }
  }


  const toggleOpenLogin = () => {
    const blurItem = document.querySelector('.login-menu')
    const loginItem = document.querySelector('.login-popup')
    blurItem.classList.toggle('blurred');
    loginItem.classList.toggle('showing')

    setEmail('');
    setOtp('');
    setLoginEmail('');
    setResetEmail('');
    setNewPassword('');
    setPassword('');
  }


  const toggleUnblur = () => {

    if (isOtpSent) {
      setIsOtpSent(false);
      return;
    }
    if (withOtpLogin) {
      setWithOtpLogin(false);
      return;
    }
    if (resetPass) {
      setResetPass(false);
      return;
    }
    setOtpbtnvalue('Send Code')
    setResetEmail('')
    const blurItem = document.querySelector('.login-menu')
    const loginItem = document.querySelector('.login-popup')
    blurItem.classList.remove('blurred');
    loginItem.classList.remove('showing')
    setTimeout(() => {
      setResetPass(false)
      setIsOtpSent(false)
    }, 500)

  }



  return (
    <section>
      <div>
        <div className='login-popup'>
          <div>
            <FontAwesomeIcon className='snap' onClick={toggleUnblur} icon={faXmark} />
          </div>
          <div className='login-item'>
            <div className='login-vactorimg'>
              <img src={loginimg} width="250px" alt="" />
            </div>
            {resetPass ? (
              <>
                <div id='login-popup-right' style={{ width: "380px" }}>

                  <div id='img-sec'>
                    <div style={{ marginBottom: '1rem' }}><img width={'100px'} src={textLogo} alt="" /></div>
                    <h2 >Forgot Password ?</h2>
                  </div>
                  <p style={{ fontSize: "13px", color: "gray" }}>Enter your email address to receive a code to reset your password.</p>

                {isOtpSent ? (
                  <form onSubmit={handleResetPassword}>
                    <div className='form-sub-ele'>
                      <label htmlFor='newPassword'>Create New Password</label>
                      <input
                        type="password"
                        name="newPassword"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                      />

                      <label htmlFor='code'>Verification Code</label>
                      <input
                        type="number"
                        name="code"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        required
                      />
                    </div>

                    <div id='login-btn-out'>
                      <button
                        id='btn-size'
                        className="cmn-btn cmn-btn-light-fill"
                        type='submit'
                        disabled={loading}
                        style={{
                          opacity: loading ? 0.6 : 1,
                          cursor: loading ? 'not-allowed' : 'pointer'
                        }}
                      >
                        {loading ? 'Processing...' : 'Reset'}
                      </button>
                    </div>
                  </form>
                ) : (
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
                      <button
                        id='btn-size'
                        className="cmn-btn cmn-btn-light-fill"
                        type='submit'
                        disabled={loading}
                        style={{
                          opacity: loading ? 0.6 : 1,
                          cursor: loading ? 'not-allowed' : 'pointer'
                        }}
                      >
                        {loading ? 'Sending...' : otpbtnvalue}
                      </button>
                    </div>
                  </form>
                )}

{/* 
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
                  ) : (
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
                          <button id='btn-size' className="cmn-btn cmn-btn-light-fill" disabled={otpbtnvalue === 'Sending'} type='submit'>{otpbtnvalue}</button>
                        </div>

                      </form>
                    </>
                  )} */}

                </div>

              </>
            ) : (
              <>
                {withOtpLogin ? (
                  <>
                    <div id='login-popup-right' style={{ width: "380px" }}>

                      <div id='img-sec'>
                        <div style={{ marginBottom: '1rem' }}><img width={'100px'} src={textLogo} alt="" /></div>
                        <h2 >Welcome to SwiftBoard</h2>
                      </div>
                      <p style={{ fontSize: "13px", color: "gray" }}>Enter your email address to receive a code to login your account.</p>


                      {isOtpSent ? (
                        <>
                          <form onSubmit={handleLoginWithOtp}>
                            <div className='form-sub-ele'>

                              <label htmlFor='code' >Verification Code</label>
                              <input
                                type="number"
                                name="code"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                required />

                            </div>
                            <div id='login-btn-out'>

                              <button className='animation-btn cmn-btn cmn-btn-light-fill' type='submit'>
                                {loading ? (
                                  <>
                                    <div class="loader"></div> Loging...
                                  </>
                                ) : (<><span> Log In</span></>)}
                              </button>


                            </div>

                          </form>
                        </>
                      ) : (
                        <>
                          <form onSubmit={reqLoginOtp}>
                            <div className='form-sub-ele'>

                              <input
                                value={loginEmail}
                                onChange={(e) => setLoginEmail(e.target.value)}
                                type="email"
                                placeholder='Registered Email..'
                                required
                              />
                            </div>
                            <div id='login-btn-out'>
                              <button id='btn-size' className="cmn-btn cmn-btn-light-fill" disabled={otpbtnvalue === 'Sending'} type='submit'>{otpbtnvalue}</button>
                            </div>

                          </form>
                        </>
                      )}

                    </div>
                  </>
                ) : (
                  <div id='login-popup-right' style={{ width: '100%' }}>
                    <div id='img-sec'>
                      <div style={{ marginBottom: '1rem' }}><img width={'100px'} src={textLogo} alt="" /></div>
                      <h2 >Welcome to Swift Board</h2>

                    </div>

                    <form onSubmit={handleSubmit}>
                      <div className='form-sub-ele'>
                        <label>User email</label>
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
                      <div className='form-sub-ele'><Link onClick={() => (setResetPass(true))} to="#!" className='rmv-decoration'>Forgot password?</Link></div>
                      <div id='login-btn-out'>
                        <button
                          className='animation-btn cmn-btn cmn-btn-light-fill'
                          type='submit'
                          disabled={loading}
                          style={{
                            opacity: loading ? 0.6 : 1,
                            cursor: loading ? 'not-allowed' : 'pointer'
                          }}
                        >
                          {loading ? (
                            <div className='Login_btn'>
                              <Loader size={18} color="#ffffff" type="spinner" />
                              <span> Logging...</span>
                            </div>
                          ) : (
                            <div className='Login_btn'>
                              <span> Log In</span>
                            </div>
                          )}
                        </button>

                        <div className='form-sub-ele'><Link onClick={() => (setWithOtpLogin(true))} to="#!" className='rmv-decoration'>Login with OTP?</Link></div>
                      </div>
                      <div className='form-sub-ele'>
                        <p>Don't have an account? <Link to="/registration" className='rmv-decoration'>Register!</Link></p>
                      </div>
                    </form>
                  </div>
                )}
              </>
            )}
          </div>
        </div>



        <div className='login-menu'>
          <div className='login-content'>
            <div id='login-list'>
              <h1>Track Your Projects with Confidence!</h1>
              <p>Gain full control your projects with Surya Group's secure <strong>Swift</strong>  software. Each client has a dedicated profile to access real- time updates, monitor project status, and receive instant bid submission notifications. Stay informed and make smarter decisions with ease!
              </p>
              <div>
                <Link className='cmn-btn cmn-btn-light-fill' onClick={toggleOpenLogin} to="#!">Login</Link>
                <Link className='cmn-btn cmn-btn-dark pulse-dart' to="/registration">Register <FontAwesomeIcon icon={faArrowRightLong} /></Link>
              </div>
            </div>
          </div>
          <div id='loginpage-video' className='login-content'>
            <ReactPlayer className="responsive-video" url="https://youtu.be/sYZktYkx68c?si=Fy1Zj-i3Qnb30w1Z" autoPlay loop />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;

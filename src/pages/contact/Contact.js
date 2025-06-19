import React, { useState } from 'react';
import axios from 'axios';

import '../../styles/contact.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import {faEnvelope} from '@fortawesome/free-solid-svg-icons';
import {faLocationDot, faSpinner} from '@fortawesome/free-solid-svg-icons';

import contactUsLogo from './../../assets/images/contactUsLogo.png'

export default function Contact() {
    const [isLoading, setIsLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {        
        e.preventDefault();
        setIsLoading(true)

        try{
            const response =  await axios.post( 'https://api.suryagroup.us/contactUsForm' , formData )
            if (response.data.success){
                alert('Thank you ' + formData['name'] + '! Form submitted and we will contact you next 24 hours. please active on your mail.');
                // Reset form data to clear the inputs
                setFormData({
                    name: '',
                    email: '',
                    message: '',
                });
            }
            else{
                alert('Your data is already in our system. we will contact you please be updated');
                // Reset form data to clear the inputs
                setFormData({
                    name: '',
                    email: '',
                    message: '',
                });
            }
        }catch(error){
            console.error('Error submitting form: ', error)
            alert('Something went wrong. Please try again later. ')
        }
        setIsLoading(false)
       
    };

  return (
    <section>
        <div className='main-width'>


            <div className='com-background' id='contact-back'>
                <div className='com-container'>
                    <h1>Contact Us</h1>
                    <p>Home / Contact Us</p>

                </div>
            </div>

            
                <div className='contact-menu'>

                    <div className='contact-inner'>
                        <div className = 'com-logo'><FontAwesomeIcon icon={faEnvelope} /></div>  
                        <h4>Email (Landline) </h4>    
                        <a class=" nav-link link-btn " href="mailto:Info@Estimation.us">Info@suryagroup.us</a>
                
                    </div>
                    
                    <div className='contact-inner'>
                        <div className='com-logo'><FontAwesomeIcon icon={faPhone} /></div>
                        <h4>Call (Landline) </h4>
                        <a class=" nav-link link-btn " href="tel:+1 (205) 521-2404">+1 (205) 521-2404</a>
                        <a class=" nav-link link-btn " href="tel:+919634377090">+91 9634377090</a>

                    </div>

                    <div className='contact-inner'>
                        <div className='com-logo'><FontAwesomeIcon icon={faLocationDot} /></div>
                        <h4>Address</h4>
                        <address>
                            3430 Winter Wood CT <br/> Marietta, GA30062 <br/> US
                        </address>

                    </div>
                </div>

                <div>
                    <div className='contact-box'>
                        <div className='contact-left'>
                            <div>
                                <div>
                                    <img

                                        src={contactUsLogo}
                                        alt='Loading....'
                                        width='100'
                                    />
                                </div>
                                <div className='contact-para text-justify'>We are always eager to hear from you! Whether you have questions, suggestions, or would like to discuss how we can assist you, feel free to get in touch. Our team is committed to providing timely support and addressing all inquiries with care. Your feedback is valuable to us as it helps us improve and serve you better. Simply fill out the form, and we will get back to you as soon as possible. Let’s connect and make great things happen!

</div>
                            </div>
                        </div>
                        <div className='contact-right'>
                            <div><h2>Contact Us</h2></div>
                            <div className='contact-form'>
                                <form onSubmit={handleSubmit}>
                                    <div className='input-cvr'>
                                        <input  className='form-input'
                                        type="text"
                                        id='name'
                                        name='name'
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder='Enter your name'
                                        required
                                        />
                                    </div>
                                    <div className='input-cvr'>
                                        <input  className='form-input'
                                        type="email"
                                        id='email'
                                        name='email'
                                        onChange={handleChange}
                                        value={formData.email}
                                        placeholder='Enter your Email'
                                        required
                                        />
                                    </div>
                                    <div className='input-cvr'>
                                        <textarea 
                                        rows='5'
                                        cols='10'
                                        name='message'
                                        placeholder='Enter message' 
                                        value={formData.message}
                                        onChange={handleChange}
                                        className='form-input'
                                        >
                                        </textarea>
                                    </div>
                                    {isLoading?(
                                        <button type='submit'><FontAwesomeIcon icon={faSpinner} spinPulse /></button>
                                    ):(
                                        <button type='submit'>Submit</button>
                                    )}
                                </form>

                            </div>
                        </div>
                    </div>
                </div>

            

        </div>
    </section>
  )
}

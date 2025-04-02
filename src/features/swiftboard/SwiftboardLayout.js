import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

import { Link, Outlet, useLocation } from 'react-router-dom'; // Renders nested routes
import logo from '../../assets/images/logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass, faBell, faComment, faUser, faCaretDown,faHouse,faFile, faFileImport,faBook,faFileInvoice } from '@fortawesome/free-solid-svg-icons';

import '../swiftboard/styles/swiftboard_layout.css'


const Swiftboard_layout = () => {

  const location = useLocation();
  const getActiveClass = (path) => (location.pathname === path ? ' active-left-nav' : '');

  const [userData, setUserData] = useState('');
  
      // Fetch user data from localStorage
      useEffect(() => {
          const storedUser = localStorage.getItem('user');
          if (storedUser) {
          setUserData(JSON.parse(storedUser)); // Parse and set user data
          }
      }, []);
  
  
  
      const navigate = useNavigate();
      const handleLogout = () => {
          const isConfirmed = window.confirm("Are you sure you want to log out?");
          if (isConfirmed) {
              // Remove the token from local storage
              localStorage.removeItem('token');
              
              // Redirect to the login page
              navigate('/login');
          } else {
              // If the user cancels, do nothing
              console.log("Logout canceled");
    }
      };
  return (
    <div>
      <header>
        {/* swiftboard-specific Navbar */}
        <nav className='nav-swift'>
            <div>
                <Link to = '/'><img src={logo} width='60px' alt="SuryaGroup" /></Link><span>Surya Group</span>
            </div>
            <div>
                <ul className='swift-nav-list'>
                    <li className="nav-right"><div className='search'><input className='search-input' type="text" placeholder='Search Swift Board'/><button className='search-btn'><FontAwesomeIcon  icon={faMagnifyingGlass} /></button></div></li>
                    <li className="nav-right"><FontAwesomeIcon className='nav-icon' icon={faBell} /></li>
                    <li className="nav-right"><FontAwesomeIcon className='nav-icon' icon={faComment} /></li>
                    <li className="nav-right" id='hidden-user'><FontAwesomeIcon className='nav-icon' icon={faUser} /><button className='profile-btn'><span>{userData.name}</span><FontAwesomeIcon className='nav-icon' icon={faCaretDown} /></button>
                        <div id='show-user'>
                          <ul>
                            <li><Link className='text-btn' to="/swiftboard/profile">Profile</Link></li>
                            <li><Link className='text-btn' to="/swiftboard/settings">Settings</Link></li>
                            <li><Link onClick={handleLogout} className='text-btn' to="/login">Logout</Link></li>
                          </ul>
                        </div>
                    </li>
                </ul>
            </div>
        </nav>
      </header>

      {/* <Navbar className = 'left-nav' >
        <div>

        </div>
      </Navbar> */}
      <div className="left-nav-bar">
        
        <ul className="nav-list">
          <li className="nav-item">
            <Link className= {`link-btn left-nav-btn ${getActiveClass('/swiftboard')}`} to='/swiftboard'>
              <FontAwesomeIcon icon={faHouse} />
              <span>Swift Board</span>  
            </Link>
          </li>
          <li className="nav-item">
            <Link className={`link-btn left-nav-btn ${getActiveClass('/swiftboard/project-history')}`} to='/swiftboard/project-history'>
              <FontAwesomeIcon icon={faFile} />
              <span>Projects</span>  
            </Link>
          </li>
          <li className="nav-item">
            <Link className={`link-btn left-nav-btn ${getActiveClass('/swiftboard/send-project')}`} to='/swiftboard/send-project'>
              <FontAwesomeIcon icon={faFileImport} />
              <span>Send Project</span>  
            </Link>
          </li>
          <li className="nav-item">
            <Link className={`link-btn left-nav-btn ${getActiveClass('/swiftboard/knowledge-base')}`} to='/swiftboard/knowledge-base'>
              <FontAwesomeIcon icon={faBook} />
              <span>Knowledge Base</span>  
            </Link>
          </li>
          <li className="nav-item">
            <Link className={`link-btn left-nav-btn ${getActiveClass('/swiftboard/profile')}`} to='/swiftboard/profile'>
              <FontAwesomeIcon icon={faUser} />
              <span>My Profile</span>  
            </Link>
          </li>
          <li className="nav-item">
            <Link className={`link-btn left-nav-btn ${getActiveClass('/swiftboard/bill-invoices')}`} to='/swiftboard/bill-invoices'>
              <FontAwesomeIcon icon={faFileInvoice} />
              <span>Bill & Invoices</span>  
            </Link>
          </li>

          
          
        </ul>
      </div>


      <main className='swiftboard-wrapper'>
        {/* Render child components (like swiftboard) */}
        <Outlet />
      </main>

      <footer>
        {/* swiftboard-specific Footer */}
        <p>&copy; 2024 swiftboard Footer</p>
      </footer>
    </div>
  );
};

export default Swiftboard_layout;

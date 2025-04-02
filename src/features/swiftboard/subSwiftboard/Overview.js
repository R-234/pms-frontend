import React, { useEffect, useState } from 'react'

export default function Overview() {
    const [userData, setUserData] = useState('');

    // Fetch user data from localStorage
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
        setUserData(JSON.parse(storedUser)); // Parse and set user data
        }
    }, []);



    
  return (
    <section>
      <div className='main-width'>

        <div>
            <h1>Welcome, {userData.name}</h1> {/* Display user data */}
            <p>Here is your dashboard information.</p>
        </div>


      </div>
    </section>
  )
}

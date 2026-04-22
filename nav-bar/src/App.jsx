import { FaAddressBook, FaBeer, FaInstagram, FaLinkedin, FaUser } from 'react-icons/fa';
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (

    <div>
      
      <div className='nav-bar'>

      <div className='logo'>Logo</div>

      <div>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contacts</li>
          <li>Testimonials</li>
        </ul>
      </div>

      <div>
        <ul>
          <li><FaLinkedin/></li>
          <li><FaUser/></li>
          <li><FaInstagram/></li>
        </ul>
      </div>

      

      </div>


    </div>
    
  )
}

export default App

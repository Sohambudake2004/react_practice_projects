import React from 'react'
import Home from './Home'
import Dashboard from './Dashboard'
import { Link } from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <div>
        <ul>
            <li>
                <Link to='/'> Home </Link>
            </li>
            <li>
                <Link to='/about'> About </Link>
            </li>
            <li>
                <Link to='/dashboard'> Dashboard</Link>
            </li>
        </ul>
    </div>

    // Navtag  see next project to demonstration
    // <div>
    //     <ul>
    //         <li>
    //             <NavLink to='/'> Home </NavLink>
    //         </li>
    //         <li>
    //             <NavLink to='/about'> About </NavLink>
    //         </li>
    //         <li>
    //             <NavLink to='/dashboard'> Dashboard</NavLink>
    //         </li>
    //     </ul>
    // </div>
  )
}

export default Navbar
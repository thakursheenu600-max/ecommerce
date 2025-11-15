import React from 'react'
import { Link } from 'react-router-dom'
import './hi.css';
import { IoIosCart } from 'react-icons/io';


const Navbar = () => {
    return (
        
        <div style={{
            height:'40px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: '#282c34',
            padding: '10px 20px',
            gap:"20px"
        }}>
            <h1>E-commerse</h1>
        <div style={{display:"flex",gap:"10px", justifyContent:"flex-end"}}>           
            <Link to={'/'}>Home</Link>
            <Link to={'/about'}>About</Link>
            <Link to={'/contact'}>Contact</Link>
            <Link to={'/songs'}>Song</Link>
            <Link to={'/cart'}>  <IoIosCart style={{ fontSize: '20px', marginRight: '5px' }} /></Link>
            </div>
            
        </div>
    )
}

export default Navbar

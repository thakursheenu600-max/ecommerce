// src/pages/SongsLayout.jsx
import React from 'react'
import { Outlet } from 'react-router-dom'
import Nav from './Nav'
import { Link } from 'react-router-dom'

const Songslayout = () => {
    return (
        <div>
           
            <Nav />

            <div style={{ display: 'flex' }}>
                <div style={{
                    width: '200px',
                    background: '#f0f0f0',
                    padding: '20px',
                    height: 'calc(100vh - 60px)'
                }}>
                    <h3>Categories</h3>
                    <ul style={{ listStyle: 'none', padding: 0 }}>
                        <li><Link to="/songs">Main Song Page</Link></li> 
                        <li><Link to="/songs/hindi">Hindi</Link></li>     
                        <li><Link to="/songs/english">English</Link></li> 
                        <li><Link to="/songs/punjabi">Punjabi</Link></li>
                    </ul>

                </div>

                {/* Content */}
                <div style={{ flex: 1, padding: '20px' }}>
                    <Outlet />
                </div>
            </div>
        </div>
    )
}

export default Songslayout

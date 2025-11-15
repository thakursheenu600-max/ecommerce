// import React,{useState} from 'react'
// import Nav from './Nav';
// import LoginModal from './pages/Login';
// import { Link, useNavigate  } from 'react-router-dom'
// import './hi.css';
// import { IoIosCart } from 'react-icons/io';
// import { useUser } from './pages/UserContext';


// // const Nav = () => {
// //   const { user } = useUser();
// //     const [search, setSearch] = useState('');
// //   const navigate = useNavigate();

// //      const handleSearch = (e) => {
// //     if (e.key === 'Enter') {
// //        // Check if the search term matches specific pages
// //       if (search.toLowerCase() === 'home') {
// //         navigate('/');
// //       } else if (search.toLowerCase() === 'contact') {
// //         navigate('/contact');
// //       } else if (search.toLowerCase() === 'about') {
// //         navigate('/about');
// //       } else {
// //         // If not a predefined term, navigate to products search
// //         navigate(`/products?search=${encodeURIComponent(search)}`);
// //       }
// //     }
// //   };
// //     return (
        
// //         <div style={{
// //             height:'40px',
// //             display: 'flex',
// //             justifyContent: 'space-between',
// //             alignItems: 'center',
// //             background: '#282c34',
// //             padding: '10px 20px',
// //             gap:"20px"
// //         }}>
// //             <h1>E-commerse</h1>
// //                {/* Search Input */}
// //       <input
// //         type="text"
// //         placeholder="Search..."
// //         value={search}
// //         onChange={(e) => setSearch(e.target.value)}
// //         onKeyDown={handleSearch}
// //         style={{
// //           padding: '6px 12px',
// //           borderRadius: '6px',
// //           border: '1px solid #ccc',
// //           fontSize: '16px'
// //         }}
// //       />
// //         <div style={{display:"flex",gap:"10px", justifyContent:"flex-end"}}>           
// //             <Link to={'/'}>Home</Link>
// //             <Link to={'/about'}>About</Link>
// //             <Link to={'/contact'}>Contact</Link>
// //             {/* <Link to={'/songs'}>Song</Link> */}
// //             <Link to="/products">Products</Link>
// //             <Link to={'/cart'}>  <IoIosCart style={{ fontSize: '20px', marginRight: '5px' }} /></Link>
// //             </div>
// //              <div style={{display:'flex',gap:"10px"}}>
// //       {/* other nav links */}
// //       {user ? (
// //         <button onClick={logout}>Logout</button>
// //       ) : (
// //         <>
// //         <button onClick={showLoginModal}>Login</button>

          
// //           <Link to="/signup">Sign Up</Link>
// //         </>
// //       )}
// //     </div>
// //         </div>
// //     )
// // }

// // export default Nav
// const Nav = ({ onLoginClick }) => {
//   const { user, logout } = useUser(); // Don't forget to include logout
//   const [search, setSearch] = useState('');
//   const navigate = useNavigate();

//   const handleSearch = (e) => {
//     if (e.key === 'Enter') {
//       const term = search.toLowerCase();
//       if (term === 'home') navigate('/');
//       else if (term === 'contact') navigate('/contact');
//       else if (term === 'about') navigate('/about');
//       else navigate(`/products?search=${encodeURIComponent(search)}`);
//     }
//   };

//   return (
//     <div style={{
//       height: '40px',
//       display: 'flex',
//       justifyContent: 'space-between',
//       alignItems: 'center',
//       background: '#282c34',
//       padding: '10px 20px',
//       gap: "20px"
//     }}>
//       <h1 style={{ color: 'white' }}>E-commerce</h1>

//       {/* Search Input */}
//       <input
//         type="text"
//         placeholder="Search..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         onKeyDown={handleSearch}
//         style={{
//           padding: '6px 12px',
//           borderRadius: '6px',
//           border: '1px solid #ccc',
//           fontSize: '16px'
//         }}
//       />

//       {/* Nav Links */}
//       <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
//         <Link to="/" style={{ color: 'white' }}>Home</Link>
//         <Link to="/about" style={{ color: 'white' }}>About</Link>
//         <Link to="/contact" style={{ color: 'white' }}>Contact</Link>
//         <Link to="/products" style={{ color: 'white' }}>Products</Link>
//         <Link to="/cart" style={{ color: 'white' }}>
//           <IoIosCart style={{ fontSize: '20px', marginRight: '5px' }} />
//         </Link>
//       </div>

//       {/* Login/Logout Buttons */}
//       <div style={{ display: 'flex', gap: "10px" }}>
//         {user ? (
//           <button onClick={logout}>Logout</button>
//         ) : (
//           <>
//             <button onClick={onLoginClick}>Login</button>
//             <Link to="/signup" style={{ color: 'white' }}>Sign Up</Link>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Nav;
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './hi.css';
import { IoIosCart } from 'react-icons/io';
import { useUser } from './pages/UserContext';

const Nav = ({ onLoginClick }) => {
  const { user, logout } = useUser();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      const term = search.toLowerCase();
      if (term === 'home') navigate('/');
      else if (term === 'contact') navigate('/contact');
      else if (term === 'about') navigate('/about');
      else navigate(`/products?search=${encodeURIComponent(search)}`);
    }
  };

  return (
    <div style={{
      height: '40px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      background: '#282c34',
      padding: '10px 20px',
      gap: "20px"
    }}>
      <h1 style={{ color: 'white' }}>E-commerce</h1>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={handleSearch}
        style={{
          padding: '6px 12px',
          borderRadius: '6px',
          border: '1px solid #ccc',
          fontSize: '16px'
        }}
      />

      <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
        <Link to="/" style={{ color: 'white' }}>Home</Link>
        <Link to="/about" style={{ color: 'white' }}>About</Link>
        <Link to="/contact" style={{ color: 'white' }}>Contact</Link>
        <Link to="/products" style={{ color: 'white' }}>Products</Link>
        <Link to="/cart" style={{ color: 'white' }}>
          <IoIosCart style={{ fontSize: '20px', marginRight: '5px' }} />
        </Link>
      </div>

      <div style={{ display: 'flex', gap: "10px" }}>
        {user ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <>
            <button onClick={onLoginClick}>Login</button>
            <Link to="/signup" style={{ color: 'white' }}>Sign Up</Link>
          </>
        )}
      </div>
    </div>
  );
};

export default Nav;

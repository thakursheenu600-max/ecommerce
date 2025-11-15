
// import React from 'react'
// import { Routes, Route } from 'react-router-dom'
// import Home from './pages/Home'
// import About from './pages/About'
// import Contact from './pages/Contact'
// import Pagenot from './pages/pagenot'
// import Songslayout from './Songlayout'
// import Hindi from './pages/Hindi'
// import English from './pages/English'
// import Punjabi from './pages/Punjabi'
// import Song from './pages/Song'
// import Cart from './pages/Cart'
// import Banner from './pages/Banner'
// import ProductGrid from './pages/Productgrid'
// import ProductPage from './pages/ProductPage'
// import { CartProvider } from './pages/CartContext'


// const App = () => {
//   return (
//     <div>
//       <CartProvider>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
        
//         <Route path="/cart" element={<Cart/>}/>
//              <Route path="/products" element={<ProductGrid />} />
//         <Route path='/banner' element={<Banner/>}/>
   
//         <Route path="/product/:id" element={<ProductPage />} />
//         <Route path="/songs" element={<Songslayout />}>
//           <Route index element={<Song />} />
//           <Route path="hindi" element={<Hindi />} />
//           <Route path="english" element={<English />} />
//           <Route path="punjabi" element={<Punjabi />} />
//         </Route>

//         <Route path="*" element={<Pagenot />} />
//       </Routes>
//       </CartProvider>
//     </div>
//   )
// }

// export default App
// // import React, { useState } from 'react';
// // import { Routes, Route } from 'react-router-dom';
// // import Home from './pages/Home';
// // import About from './pages/About';
// // import Contact from './pages/Contact';
// // import Pagenot from './pages/pagenot';
// // import Songslayout from './Songlayout';
// // import Hindi from './pages/Hindi';
// // import English from './pages/English';
// // import Punjabi from './pages/Punjabi';
// // import Song from './pages/Song';
// // import Cart from './pages/Cart';
// // import Banner from './pages/Banner';
// // import ProductGrid from './pages/Productgrid';
// // import ProductPage from './pages/ProductPage';
// // import Footer from './pages/Footer';
// // import { CartContext } from './pages/CartContext';

// // const App = () => {
  
  
// //   return (
// //     <div>
// //           <CartContextProvider>
     
  
// //       <Routes>
// //         <Route path="/" element={<Home />} />
// //         <Route path="/about" element={<About />} />
// //         <Route path="/contact" element={<Contact />} />
// //         <Route path="/cart" element={<Cart/>}/>
         
// //         <Route path="/products" element={<ProductGrid addToCart={addToCart} />} />
// //         <Route path="/product/:id" element={<ProductPage addToCart={addToCart} />} />
// //         <Route path="/banner" element={<Banner />} />
// //         <Route path="/songs" element={<Songslayout />}>
// //           <Route index element={<Song />} />
// //           <Route path="hindi" element={<Hindi />} />
// //           <Route path="english" element={<English />} />
// //           <Route path="punjabi" element={<Punjabi />} />
// //         </Route>
// //         <Route path="*" element={<Pagenot />} />
      

// //       <Route path='footer' element={ <Footer />}/>
    
// //       </Routes>
// //       </CartContextProvider>
// //     </div>
// //   );
// // };

// // export default App;
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button } from 'react-bootstrap';
import Nav from './Nav'; // Your navbar
import LoginModal from './pages/Login';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Pagenot from './pages/Pagenot';
// import Songslayout from './Songslayout';
// import Hindi from './pages/Hindi';
// import English from './pages/English';
// import Punjabi from './pages/Punjabi';
// import Song from './pages/Song';
import Cart from './pages/Cart';
import Banner from './pages/Banner';
import ProductGrid from './pages/Productgrid';
import ProductPage from './pages/ProductPage';
import {CartProvider} from './pages/CartContext'// Ensure correct import path
// import Nav from './Nav'; // Optional: if you want a Navbar
import { UserProvider } from './pages/UserContext';
import Login from './pages/Login';
import Signup from './pages/SignUp';
const App = () => {
   const [showLogin, setShowLogin] = useState(false);
  return (
    <div>
      <CartProvider>
  
   <UserProvider>
                  
<Nav onLoginClick={() => setShowLogin(true)} />
<LoginModal show={showLogin} handleClose={() => setShowLogin(false)} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/products" element={<ProductGrid />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/banner" element={<Banner />} />
            {/* <Route path="/songs" element={<Songslayout />}>
              <Route index element={<Song />} />
              <Route path="hindi" element={<Hindi />} />
              <Route path="english" element={<English />} />
              <Route path="punjabi" element={<Punjabi />} />
            </Route> */}
            <Route path="*" element={<Pagenot />} />
               <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          </Routes>

        </UserProvider>
      </CartProvider>
    </div>
  );
};

export default App;


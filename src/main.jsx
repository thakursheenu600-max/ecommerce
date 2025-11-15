// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
// src/App.jsx
// import React from 'react';
// import Card from './components/Card'; // <-- import it here

// function App() {
//   return (
//     <div>
//       <h1>My Card App</h1>
//       <Card 
//         title="React Card"
//         description="This is a simple reusable card component."
        
//       />
//     </div>
//   );
// //}

// export default App;

import React from 'react';
import ReactDOM from 'react-dom/client';
// import App1 from './App1.jsx';
// import Obj from './Obj.jsx';
// import Cnt from './Cnt.jsx';
// import Swt from './Swt.jsx';
// import Gal from './gal.jsx';
// // import img from './img.jsx';
// import Fm from './Fm.jsx';
// import List from './List.jsx';
// import To from './todolist/To';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { CartProvider} from './pages/CartContext';

ReactDOM.createRoot(document.getElementById('root')).render(

    <BrowserRouter>
    <CartProvider>

    <App/>
    </CartProvider>
    </BrowserRouter>
    /* <Obj />
    <Cnt/>
    <Swt/>
    <Gal/>
    <Fm/>
    <List/> */
    /* <img/> *//* <To/> */

);

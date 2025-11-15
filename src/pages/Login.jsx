// import React, { useState } from 'react';
// import { Modal, Button, Form } from 'react-bootstrap';
// import { useNavigate } from 'react-router-dom';
// import { useUser } from './UserContext';

// const LoginModel = ({show, handleClose }) => {
//   const [email, setEmail] = useState('');
//   const [password,setPassword]=useState('');
//   const { login } = useUser();
//   const navigate = useNavigate();

//   const handleLogin = () => {
//     login({ email,password }); // Mock login,
//      handleClose(); 
//     navigate('/');
//   };

// //   return (
// //     <div style={{margin:'0px 5px', padding: 20 }}>
// //       <h2>Login</h2>
// //       <input
// //         type="email"
// //         placeholder="Email"
// //         value={email}
// //         onChange={e => setEmail(e.target.value)}
// //           style={{ display: 'block',  marginBottom: '10px', padding: '8px' }}
// //       />
      
      
// //       <input type='password'
// //       placeholder='password'
// //       value={password}
// //       onChange={e=>setPassword(e.target.value)}
// //   style={{ display: 'block',  marginBottom: '10px', padding: '8px' }}/>
// //       <button  onClick={handleLogin}>Login</button>
// //     </div>
// //   );
// // };
// return(
//     <Modal show={show} onHide={handleClose} centered>
//       <Modal.Header closeButton>
//         <Modal.Title>Login</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>
//         <Form>
//           <Form.Group controlId="formEmail">
//             <Form.Label>Email</Form.Label>
//             <Form.Control 
//               type="email" 
//               placeholder="Enter email" 
//               value={email}
//               onChange={e => setEmail(e.target.value)}
//             />
//           </Form.Group>

//           <Form.Group controlId="formPassword" className="mt-3">
//             <Form.Label>Password</Form.Label>
//             <Form.Control 
//               type="password" 
//               placeholder="Password" 
//               value={password}
//               onChange={e => setPassword(e.target.value)}
//             />
//           </Form.Group>
//         </Form>
//       </Modal.Body>
//       <Modal.Footer>
//         <Button variant="secondary" onClick={handleClose}>Close</Button>
//         <Button variant="primary" onClick={handleLogin}>Login</Button>
//       </Modal.Footer>
//     </Modal>
//   );
// };

// export default LoginModal;

import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useUser } from './UserContext';

const LoginModal = ({ show, handleClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useUser();
  const navigate = useNavigate();

  const handleLogin = () => {
    login({ email, password });
    handleClose();      // close the modal
    navigate('/');      // redirect to homepage
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Login</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group controlId="formEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control 
              type="email" 
              placeholder="Enter email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </Form.Group>

          <Form.Group controlId="formPassword" className="mt-3">
            <Form.Label>Password</Form.Label>
            <Form.Control 
              type="password" 
              placeholder="Password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleLogin}>
          Login
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default LoginModal;

// import React, { useState } from 'react'

// const Fom = () => {
//     const[name,setName]=useState("")
//     const[email,setEmail]=useState("")
//     const[password,setPassword]=useState("")

//     function handleSubmit(){
//         console.log({name,email,password});
//         setName('');
//         setEmail('');
//         setPassword('');
//     }

//   return (
//     <div style={{
//         display:'flex',
//         flexDirection:'column',
//         gap:'10px',
//         padding:'20px',
//         fontSize:'20px',
//         width:"400px",
//         backgroundColor:'lightpink',
//     }}>
//         <h1>Registration form</h1>
//         <label htmlFor='name'>Name</label>
//         <input value={name} onChange={(e)=>{setName(e.target.value)}}style={{height:"40px",fontSize:"20px",borderRadius:"5px"}} type='text'></input>
//          <label htmlFor='email'>Email</label>
//          <input value={email} onChange={(e)=>{setEmail(e.target.value)}}style={{height:"40px",fontSize:"20px",borderRadius:"5px"}} type='text'></input>
//          <label htmlFor='password'>Password</label>
//          <input  value={password} onChange={(e)=>{setPassword(e.target.value)}} style={{height:"40px",fontSize:"20px",borderRadius:"5px"}} type='text'></input>
//          <button onClick={handleSubmit} style={{height:"40px",margin:'25px', fontSize:"20px",color:'white' ,backgroundColor:'lightpink'}}>Submit</button>


//     </div>
//   )
// }

// export default Fom
import React, { useState } from 'react';

const Fom = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    function handleSubmit() {
        console.log({ name, email, password });
        setName('');
        setEmail('');
        setPassword('');
    }

    const inputStyle = {
        height: "40px",
        fontSize: "20px",
        borderRadius: "5px",
        padding: "0 10px",
        width: "100%",
        boxSizing: "border-box"
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '20px',
            fontSize: '20px',
            width: "400px",
            backgroundColor: 'lightpink',
        }}>
            <h1>Registration form</h1>

            <label htmlFor='name'>Name</label>
            <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={inputStyle}
                type='text'
            />

            <label htmlFor='email'>Email</label>
            <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={inputStyle}
                type='text'
            />

            <label htmlFor='password'>Password</label>
            <div style={{ position: 'relative', width: '100%' }}>
                <input
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ ...inputStyle, paddingRight: "50px" }}
                    type={showPassword ? 'text' : 'password'}
                />
                <button
                    onMouseEnter={() => setShowPassword(true)}
                    onMouseLeave={() => setShowPassword(false)}
                    style={{
                        position: 'absolute',
                        right: '10px',
                        top: '5px',
                        height: '30px',
                        fontSize: '14px',
                        border: 'none',
                        backgroundColor: '#fff',
                        cursor: 'pointer',
                        borderRadius: '4px',
                        padding: '0 5px'
                    }}
                >
                    👁️
                </button>
            </div>

            <button
                onClick={handleSubmit}
                style={{
                    height: "40px",
                    margin: '25px',
                    fontSize: "20px",
                    color: 'white',
                    backgroundColor: 'lightpink'
                }}
            >
                Submit
            </button>
        </div>
    );
};

export default Fom;


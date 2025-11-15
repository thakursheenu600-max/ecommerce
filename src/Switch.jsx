import React,{useState} from 'react'

const Switch = () => {
const [flag,setFlag] = useState(true);

 function chnageSwiitch(){
    // if(flag){
    //     setFlag(false)

    //     }
    // else{
    //     setFlag(true);
    // }    
    setFlag(!flag)
 }




  return (
    <div

    onClick={chnageSwiitch}
    
    style={{
        height:"100px",
        width:"200px",
        backgroundColor:flag?"green":"red",
        borderRadius:"60px",
        display:"flex",
        alignItems:"center",
        justifyContent:flag?"end":"start",
        padding:"0 3px",
    }}>
      
      <div style={{
        height:"94px",
        width:"94px",
        backgroundColor:"white",
        borderRadius:"50px",
        display:"flex",
        flexWrap:"wrap"
      }}>

      </div>
    </div>
  )
}

export default Switch

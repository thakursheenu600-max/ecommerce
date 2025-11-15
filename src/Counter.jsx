import React,{useState} from 'react'

const Counter = () => {
    const[count,setCount ] =useState(0);
    
    function incCounter(){
        setCount(count+1)
        
    }
    function decCounter(){
        setCount(count-1)
      
    }
    console.log("rendering..")

  return (
    <div style={{display:'flex', gap:"12px",}}>

      <button onClick={decCounter}>-</button>
      <span >Count:{count}</span>
      <button onClick={incCounter}>+</button>
    
    </div>
  )
}

export default Counter

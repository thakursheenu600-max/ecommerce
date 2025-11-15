import React, { useState } from 'react'; 
import { AiOutlineFileDone } from "react-icons/ai";
import { FcDeleteDatabase } from "react-icons/fc";
import { GrUpdate } from "react-icons/gr";
import { FaRegSave } from "react-icons/fa";
import { todos } from '../data';



const DO = ({todo,deleteTodo,updateTodo,doneTodo})=>{
        // const[isCompleted,setIsCompleted]= useState(false)
        const[update,setUpdate]=useState(false)
         const[inputvalue,setInputvalue]=useState(todo.title);
         console.log(todos)
  return (
    
         <div style={{width: '90%',

          backgroundColor:todo.status=="done"?"lightgreen":"lightcoral",
           borderRadius: '8px' ,
           height:"40px",
           display:"flex",
           justifyContent:"space-between"
           ,alignItems:"center",
           padding:"0 10px"}}>
        {
            !update?
        <span>{todo.title}</span>
        :
        <input value={inputvalue} onChange={(e)=>setInputvalue(e.target.value)}type='text' />
}
{
       update?
       <button onClick={()=>{updateTodo(todo.id,inputvalue)
        setUpdate(false)
       }}><FaRegSave /></button>
       :

        <div style={{ display: 'flex', gap: '10px' }}>
        <button onClick={()=>doneTodo(todo.id)}><AiOutlineFileDone /></button>
        <button onClick={()=>deleteTodo(todo.id)}><FcDeleteDatabase /></button>
        <button onClick={()=>setUpdate(true)}><GrUpdate /></button>
        </div>
}
        </div> 

        
        
    
  )

}

export default DO
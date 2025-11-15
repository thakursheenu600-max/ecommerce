import React, { useState } from 'react'
import DO from './DO'
import { todos } from '../data'

const To= ()=>{

    const[tododata,setTododata]=useState(JSON.parse(localStorage.getItem("todos")));

    const[inputvalue,setInputvalue]=useState("");
    



function addTodo(){

    let l=tododata.length;
    let obj={
        id:tododata[l-1].id+1,
        title:inputvalue,
        status:"pending"
    }
 let newTodosArray=[...tododata,obj];
 setTododata(newTodosArray)

 localStorage.setItem("todos",JSON.stringify(newTodosArray))
}
 function deleteTodo(id){
  let newTodoArray=[]
  for(let i=0;i<tododata.length;i++){
    if(tododata[i].id!==id){
      newTodoArray.push(tododata[i])
    }
  }
  setTododata(newTodoArray);
  
 localStorage.setItem("todos",JSON.stringify(newTodoArray))

 }
 function updateTodo(id,data){
  let newTodoArray=[]

  for(let i=0;i<tododata.length;i++){
    if(tododata[i].id==id){
     tododata[i].title=data;
     newTodoArray.push(tododata[i])
    }
    else{
      newTodoArray.push(tododata[i])
    }
  }
  setTododata(newTodoArray);
  
 localStorage.setItem("todos",JSON.stringify(newTodoArray))
 }

 function doneTodo(id){
  let newTodoArray=[]

  for(let i=0;i<tododata.length;i++){
    if(tododata[i].id==id){
     tododata[i].status='done';
     newTodoArray.push(tododata[i])
    }
    else{
      newTodoArray.push(tododata[i])
      
    }
  }
  setTododata(newTodoArray);
  
 localStorage.setItem("todos",JSON.stringify(newTodoArray))
 }



 
  return (
    <div style={{width: '400px'
    , margin: 'auto',
     padding: '20px 0', 
     backgroundColor:'lightgrey',
      borderRadius: '8px' ,
      height:"400px",
      display:'flex',
      flexDirection:"column",
      gap:"5px",
      alignItems:"center"}}>
        <h1>Todo List</h1>
 


 <div style={{
    display:"flex",
    height:'40px',
    justifyContent:"space-between",
    width:"95%",
 }}>
    <input value={inputvalue} onChange={(e)=>setInputvalue(e.target.value)} style={{width:"70%"}} type='text' />
    <button onClick={addTodo}>Add </button>
 </div>

        {
  tododata.map((todo) => {
    return <DO key={todo.id} todo={todo} deleteTodo={deleteTodo}  updateTodo={updateTodo} doneTodo={doneTodo}  />;
  })
}

    </div>
    
  )
}

export default To

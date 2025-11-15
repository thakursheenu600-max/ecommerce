import React from "react";

function Card1(props) {
  return (
    <div style={{ 
      width: "300px", 
      margin: "20px", 
      padding: "15px", 
      border: "1px solid #ccc", 
      borderRadius: "10px", 
      background: "coral" 
    }}>
      <img 
        src={props.image || "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfCBQAq4fDkjizcfZGBW_6ir3gL4Kd8b_3fA&s"} 
        alt="Card" 
        style={{ width: "100%", borderRadius: "8px",    height: "200px", 
          objectFit: "cover", 
          }} 
      />
      <h2>{props.title || "Title"}: {props.text || "View"}</h2>
      <p>{props.description || "This is a simple card."}</p>
      <button>{props.buttonText || "Click Me"}</button>
    </div>
  );
}

export default Card1;

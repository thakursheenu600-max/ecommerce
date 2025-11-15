import React from "react";
import Card1 from "./Card1";

function App1() {
  return (
    <div style={{ 
      display: "flex", 
      flexWrap: "wrap", 
      justifyContent: "center", 
      background: "#eee", 
      padding: "20px" 
    }}>
      <Card1 
        image="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
        title="Nature"
        text="Lake View"
        description="A peaceful lake."
        buttonText="Explore"
      />
      <Card1 
      image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTc9APxkj0xClmrU3PpMZglHQkx446nQPG6lA&s"
        title="City"
        text="Night Lights"
        description="City lights at night."
        buttonText="Discover"
      />
      <Card1 />
      <Card1 />
      <Card1 />

    </div>
  );
}

export default App1;

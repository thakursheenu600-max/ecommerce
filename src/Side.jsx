// import React from "react";

// function Side({ data }) {
//   return (
//     <div style={{
//       width: '300px',
//       backgroundColor: '#f0f8ff',
//       padding: '20px',
//       borderRadius: '12px',
//       boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
//       display: 'flex',
//       flexDirection: 'column',
//       gap: '10px',
//       fontFamily: 'Arial, sans-serif'
//     }}>
//       <img 
//         style={{ width: '100%', borderRadius: '8px', marginBottom: '10px' }} 
//         src={data.thumbnail} 
//         alt={data.title} 
//       />
//       <h2 style={{ fontSize: '20px', margin: '0 0 5px' }}>{data.title}</h2>
//       <p style={{ margin: 0 }}>{data.description}</p>
//       <p><strong>Category:</strong> {data.category}</p>
//       <p><strong>Price:</strong> ${data.price}</p>
//       <p><strong>Discount:</strong> {data.discountPercentage}%</p>
//       <p><strong>Ratings:</strong> {data.rating}</p>
//       <p><strong>Stock:</strong> {data.stock}</p>
//       <p><strong>Tags:</strong> {data.tags.join(', ')}</p>
//       <p><strong>Brand:</strong> {data.brand}</p>
//     </div>
//   );
// }

// export default Side;
import React from "react";

function Side({ data }) {
  return (
    <div style={{
      width: '300px',
      backgroundColor: '#ffffff',
      padding: '20px',
      borderRadius: '16px',
      boxShadow: '0 6px 20px rgba(0, 0, 0, 0.1)',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
      color: '#333'
    }}>
      <img 
        src={data.thumbnail} 
        alt={data.title} 
        style={{
          width: '100%',
          height: '200px',
          objectFit: 'cover',
          borderRadius: '12px'
        }}
      />
      <h2 style={{
        fontSize: '22px',
        color: '#222'
      }}>{data.title}</h2>
      
      <p style={{ fontSize: '14px', color: '#555' }}>{data.description}</p>
      <div style={{ fontSize: '14px', lineHeight: '1.6' }}>
        <p><strong>Category:</strong> {data.category}</p>
        <p><strong>Price:</strong> <span style={{ color: '#008060' }}>${data.price}</span></p>
        <p><strong>Discount:</strong> {data.discountPercentage}%</p>
        <p><strong>Ratings:</strong> ⭐ {data.rating}</p>
        <p><strong>Stock:</strong> {data.stock}</p>
        <p><strong>Brand:</strong> {data.brand}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
          {data.tags.map((tag, i) => (
            <span key={i} style={{
              backgroundColor: '#f0f0f0',
              padding: '4px 8px',
              borderRadius: '12px',
              fontSize: '12px',
              color: '#666'
            }}>{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Side;


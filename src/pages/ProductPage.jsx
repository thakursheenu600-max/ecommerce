// import { useParams } from 'react-router-dom';
// import products from '../data.js';

// const ProductPage = () => {
//   const { id } = useParams();
//   const product = products.find(p => p.id === Number(id));

//   console.log("Product ID from URL:", id);
//   console.log("Products:", products);
//   console.log("Found product:", product);

//   if (!product) return <h2>Product not found</h2>;

//   return (
//     <div
//       style={{
//         padding: '40px',
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//         border: '2px solid black',
//         borderRadius: '12px',
//         boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
//         backgroundColor: '#f9f9f9',
//         maxWidth: '700px',
//         margin: '40px auto',
//       }}
//     >
//       <h1>{product.title}</h1>
//       <img
//         src={product.thumbnail}
//         alt={product.title}
//         style={{
//           width: '300px',
//           borderRadius: '10px',
//           marginBottom: '20px',
//               cursor: 'zoom-in', // This changes the cursor
//     transition: 'transform 0.3s ease', // Smooth animation
//   }}
//   onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.09)')}
//   onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
// />
//       <p style={{ maxWidth: '600px', fontSize: '18px', textAlign: 'center' }}>
//         {product.description}
//       </p>
//       <h3 style={{ marginTop: '10px', color: '#333' }}>${product.price}</h3>
//       <p><strong>Brand:</strong> {product.brand}</p>
//     </div>
//   );
// };

// export default ProductPage;
import { useParams } from 'react-router-dom';
import products from '../data.js';

const ProductPage = ({ addToCart }) => {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div style={{
      padding: '40px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      border: '2px solid black',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      backgroundColor: '#f9f9f9',
      maxWidth: '700px',
      margin: '40px auto',
    }}>
      <h1>{product.title}</h1>
      <img
        src={product.thumbnail}
        alt={product.title}
        style={{
          width: '300px',
          borderRadius: '10px',
          marginBottom: '20px',
          cursor: 'zoom-in',
          transition: 'transform 0.3s ease',
        }}
        onMouseOver={e => (e.currentTarget.style.transform = 'scale(1.09)')}
        onMouseOut={e => (e.currentTarget.style.transform = 'scale(1)')}
      />
      <p style={{ maxWidth: '600px', fontSize: '18px', textAlign: 'center' }}>{product.description}</p>
      <h3 style={{ marginTop: '10px', color: '#333' }}>${product.price}</h3>
      <p><strong>Brand:</strong> {product.brand}</p>
                {/* Render rating if it exists and is a number */}
            <h5>{product.rating ? `Rating: ${product.rating.value}` : 'No rating available'}</h5>
            
            {/* Render reviews correctly */}
            {product.reviews && Array.isArray(product.reviews) ? (
              <div>
                <h6>{product.reviews.length} review(s)</h6>
                <ul>
                  {product.reviews.map((review, index) => (
                    <li key={index}>
                      <strong>{review.reviewerName}</strong> rated it {review.rating} stars.
                      <p>{review.comment}</p>
                      <p><em>{review.date}</em></p>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p>No reviews yet</p>
            )}

      <button
        onClick={() => addToCart(product)}
        style={{
          marginTop: '20px',
          backgroundColor: '#007bff',
          color: 'white',
          padding: '10px 20px',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductPage;

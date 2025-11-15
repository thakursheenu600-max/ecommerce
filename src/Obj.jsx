import React from 'react'
import Side from './Side';;
import products from './data';


function Obj() {
  console.log(products)

  return (
    <div style={{display:"flex",justifyContent:"center",gap:'12px',flexWrap:"wrap",padding:"20px"}}>
 
    

<Side data={products[0]} />

<Side data={products[1]} />

<Side data={products[2]} />

<Side data={products[3]} />

<Side data={products[4]} />

<Side data={products[5]} />

<Side data={products[6]} />

<Side data={products[7]} />

<Side data={products[8]} />

<Side data={products[9]} />






      </div>

  )
}

export default Obj


import React from 'react'
// import Nav from '../Nav'
import Banner from './Banner'
import ProductPage from './ProductPage'
import ProductGrid from './Productgrid'
import Footer from './Footer'

const Home = () => {
    return (
        <div>
            {/* <Nav/> */}
            <Banner/>
            <ProductGrid/>
            <Footer/>
            {/* <ProductGrid/> */}
            {/* <h1>THIS is home page </h1> */}
            {/* <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos tempora omnis nulla culpa? Reiciendis excepturi sequi corrupti sapiente eveniet fugit enim ut recusandae voluptate minus, veritatis nesciunt quae in pariatur.</p> */}
        </div>
    )
}

export default Home

import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductCard from './ProductCard'

const FeaturedProducts = () => {
  const { products } = useContext(ShopContext);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  
  useEffect(() => {
    // Get a mix of products for featured section
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    setFeaturedProducts(shuffled.slice(0, 8));
  }, [products]);

  return (
    <div className='my-10'>
      <div className='text-center py-8 text-3xl'>
        <Title text1={'FEATURED'} text2={'PRODUCTS'}/>
        <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600 mt-2'>
          Discover our handpicked selection of premium products
        </p>   
      </div>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 gap-y-6'>
        {
          featuredProducts.map((item, index) => (
            <ProductCard key={index} product={item} />
          ))
        }
      </div>
    </div>
  )
}

export default FeaturedProducts








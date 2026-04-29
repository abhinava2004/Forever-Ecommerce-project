import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Hero from '../component/Hero'
import LatestCollection from '../component/LatestCollection'
import BestSeller from '../component/BestSeller'
import FeaturedProducts from '../component/FeaturedProducts'
import OurPolicy from '../component/OurPolicy'
import NewsletterBox from '../component/NewsletterBox'
import Title from '../component/Title'
import ProductCard from '../component/ProductCard'
import { Link } from 'react-router-dom'

const Home = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    if (showSearch && search) {
      const filtered = products.filter(item => 
        item.name.toLowerCase().includes(search.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  }, [search, showSearch, products]);

  return (
    <div>
      <Hero/>
      
      {/* Search Results Section */}
      {showSearch && search && searchResults.length > 0 && (
        <div className='my-10'>
          <div className='text-center py-8 text-3xl'>
            <Title text1={'SEARCH'} text2={'RESULTS'}/>
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600 mt-2'>
              Found {searchResults.length} product{searchResults.length !== 1 ? 's' : ''} matching "{search}"
            </p>
            <Link 
              to='/collection' 
              className='inline-block mt-4 text-sm text-blue-600 hover:text-blue-800 underline'
            >
              View all results in Collection →
            </Link>
          </div>
          <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
            {searchResults.slice(0, 10).map((item, index) => (
              <ProductCard key={index} product={item} />
            ))}
          </div>
          {searchResults.length > 10 && (
            <div className='text-center mt-6'>
              <Link 
                to='/collection' 
                className='inline-block px-6 py-2 border border-gray-400 text-gray-700 hover:bg-gray-100 rounded'
              >
                View All {searchResults.length} Results
              </Link>
            </div>
          )}
        </div>
      )}

      {showSearch && search && searchResults.length === 0 && (
        <div className='my-10 text-center py-8'>
          <p className='text-xl text-gray-600'>No products found matching "{search}"</p>
          <Link 
            to='/collection' 
            className='inline-block mt-4 text-sm text-blue-600 hover:text-blue-800 underline'
          >
            Browse all products →
          </Link>
        </div>
      )}

      {(!showSearch || !search) && (
        <>
          <LatestCollection/>
          <BestSeller/>
          <FeaturedProducts/>
        </>
      )}
      
      <OurPolicy/>
      <NewsletterBox/>
    </div>
  )
}

export default Home

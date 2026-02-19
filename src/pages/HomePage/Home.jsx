import React from 'react'
import Hero from '../../components/HomePageComponents/Hero'
import CategoryCards from '../../components/HomePageComponents/CategoryCards'
import FeaturedHitProducts from '../../components/HomePageComponents/FeaturedHitProducts'
import Newsletter from '../../components/HomePageComponents/Newsletter'

export default function Home() {
  return (
    <div  >
        <Hero/>
        <CategoryCards/>
        <FeaturedHitProducts/>
        <Newsletter/>
    </div>
  )
}

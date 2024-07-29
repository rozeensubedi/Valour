import React from 'react'
import TravelStyle from '../../travel.style'
import Banner from '../../banner/banner'
import "../../../../common/assets/css/index.css"
import PopularTours from '../../popular-tours/popular-tours'
import NewsArticles from '../../news-articles/news-articles'
import DiscountArea from '../../discount-area/discount-area'

function Index() {
  return (
    <>
    <TravelStyle/>
    <Banner/>
    <PopularTours/>
    <DiscountArea/>
    <NewsArticles/>
    </>
  )
}

export default Index
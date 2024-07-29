import React from 'react'
import TravelStyle from '../../travel.style'
import Banner from '../../banner/banner'
import "../../../../common/assets/css/index.css"
import PopularTours from '../../popular-tours/popular-tours'
import NewsArticles from '../../news-articles/news-articles'
import DiscountArea from '../../discount-area/discount-area'
import SubscribeArea from '../../subscribe-area/subscrible-area'

function Index() {
  return (
    <>
    <TravelStyle/>
    <Banner/>
    <PopularTours/>
    <DiscountArea/>
    <NewsArticles/>
    <SubscribeArea/>
    </>
  )
}

export default Index
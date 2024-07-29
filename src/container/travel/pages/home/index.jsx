import React from 'react'
import TravelStyle from '../../travel.style'
import Banner from '../../banner/banner'
import "../../../../common/assets/css/index.css"
import PopularTours from '../../popular-tours/popular-tours'
import NewsArticles from '../../news-articles/news-articles'

function Index() {
  return (
    <>
    <TravelStyle/>
    <Banner/>
    <PopularTours/>
    <NewsArticles/>
    </>
  )
}

export default Index
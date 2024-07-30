import React from 'react'
import TravelStyle from '../../travel.style'
import Banner from '../../banner/banner'
import "../../../../common/assets/css/index.css"
import Header from '../../header/header'
import About from '../../about/about'
import BookingSearch from '../../booking-search/booking-search'
import Destination from '../../top-destination/top-destination'
import PopularTours from '../../popular-tours/popular-tours'
import NewsArticles from '../../news-articles/news-articles'
import DiscountArea from '../../discount-area/discount-area'
import SubscribeArea from '../../subscribe-area/subscrible-area'
import AppInfo from '../../app-info/app-info'
import ContactUsStyle from '../../contact-us/contact-us.style'
import ContactUs from '../../contact-us/contact-us'

function Index() {
  return (
    <>
    <TravelStyle/>
    <Header/>
    <Banner/>
    <BookingSearch/>
    <About/>
    <Destination/>
    <AppInfo/>
    <PopularTours/>
    <DiscountArea/>
    <NewsArticles/>
    <SubscribeArea/>
    <ContactUs/>
    </>
  )
}

export default Index
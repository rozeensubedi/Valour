import React from 'react'
import TravelStyle from '../../travel.style'
import Banner from '../../banner/banner'
import "../../../../common/assets/css/index.css"
import Header from '../../header/header'
import About from '../../about/about'
import BookingSearch from '../../booking-search/booking-search'
import Destination from '../../top-destination/top-destination'

function Index() {
  return (
    <>
    <TravelStyle/>
    <Header/>
    <Banner/>
    <BookingSearch/>
    <About/>
    <Destination/>
    </>
  )
}

export default Index
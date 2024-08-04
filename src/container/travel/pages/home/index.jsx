import React from "react"
import TravelStyle from "../../travel.style"
import Banner from "../../banner/banner"
import "../../../../common/assets/css/index.css"
import Header from "../../header/header"
import About from "../../about/about"
import BookingSearch from "../../booking-search/booking-search"
import Destination from "../../top-destination/top-destination"
import PopularTours from "../../popular-tours/popular-tours"
import NewsArticles from "../../news-articles/news-articles"
import DiscountArea from "../../discount-area/discount-area"
import SubscribeArea from "../../subscribe-area/subscrible-area"
import AppInfo from "../../app-info/app-info"
import ContactUs from "../../contact-us/contact-us"
import Testimonial from "../../testimonial/testimonial"
import PricingTable from "../../pricing-table/pricing-table"
import Footer from "../../footer/footer"
import {data} from "../../../../common/data/travel/index"

function Index() {
  return (
    <>
      <TravelStyle />
      <Header navLinks={data.navLinks} socialLinks={data.socialLinks}/>
      <Banner bannerItems={data.bannerItems}/>
      <BookingSearch />
      <About aboutItems={data.aboutItems}/>
      <Destination topDestinations={data.topDestination}/>
      <AppInfo />
      <DiscountArea />
      <PopularTours popularTours={data.popularTours}/>
      <Testimonial testimonials={data.testimonials}/>
      <PricingTable pricingTable = {data.pricingTable}/>
      <SubscribeArea />
      <NewsArticles blogs = {data.blogs}/>
      <ContactUs accordianList={data.accordians}/>
      <Footer socialLinks={data.socialLinks} footerList={data.footerList}/>
    </>
  )
}

export default Index

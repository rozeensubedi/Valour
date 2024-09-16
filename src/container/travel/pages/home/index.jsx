import React, { Suspense, lazy } from "react"
import "../../../../common/assets/css/index.css"

import TravelStyle from "../../travel.style"
import Banner from "../../banner/banner"
import Header from "../../header/header"
import BookingSearch from "../../booking-search/booking-search"
import { Seo } from "../../../../common/components/seo"
import DiscountArea from "../../discount-area/discount-area"
import PricingTable from "../../pricing-table/pricing-table"
import SubscribeArea from "../../subscribe-area/subscrible-area"
import Footer from "../../footer/footer"

const About = lazy(() => import("../../about/about"))
const Destination = lazy(() => import("../../top-destination/top-destination"))
const PopularTours = lazy(() => import("../../popular-tours/popular-tours"))
const NewsArticles = lazy(() => import("../../news-articles/news-articles"))

const AppInfo = lazy(() => import("../../app-info/app-info"))
const ContactUs = lazy(() => import("../../contact-us/contact-us"))
const Testimonial = lazy(() => import("../../testimonial/testimonial"))


function Index() {
  return (
    <>
      <TravelStyle />
      <Seo />
      <Header />
      <Banner />
      <BookingSearch />

      <Suspense fallback={<div>Loading...</div>}>
        <About />
        <Destination />
        
      </Suspense>

      <DiscountArea />

        <Suspense fallback={<div>Loading...</div>}>
        <PopularTours/>
        <AppInfo />
        <Testimonial/>
        </Suspense>

        <PricingTable />
        <SubscribeArea />

        <Suspense fallback={<div>Loading...</div>}>
        <NewsArticles />
        <ContactUs />
        </Suspense>


        <Footer  />
    </>
  )
}

export default Index

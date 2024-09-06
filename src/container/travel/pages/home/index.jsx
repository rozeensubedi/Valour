import React, { Suspense, lazy } from "react"
import "../../../../common/assets/css/index.css"

import TravelStyle from "../../travel.style"
import Banner from "../../banner/banner"
import Header from "../../header/header"
import BookingSearch from "../../booking-search/booking-search"
import { Seo } from "../../../../common/components/seo"

const About = lazy(() => import("../../about/about"))
const Destination = lazy(() => import("../../top-destination/top-destination"))
const PopularTours = lazy(() => import("../../popular-tours/popular-tours"))
const NewsArticles = lazy(() => import("../../news-articles/news-articles"))
const DiscountArea = lazy(() => import("../../discount-area/discount-area"))
const SubscribeArea = lazy(() => import("../../subscribe-area/subscrible-area"))
const AppInfo = lazy(() => import("../../app-info/app-info"))
const ContactUs = lazy(() => import("../../contact-us/contact-us"))
const Testimonial = lazy(() => import("../../testimonial/testimonial"))
const PricingTable = lazy(() => import("../../pricing-table/pricing-table"))
const Footer = lazy(() => import("../../footer/footer"))

function Index() {
  return (
    <>
      <TravelStyle />
      <Seo />
      <Header />
      <Banner />
      <BookingSearch />
      <Suspense fallback={<></>}>
        <About />
        <Destination />
        <DiscountArea />
        <PopularTours/>
        <AppInfo />
        <Testimonial/>
        <PricingTable />
        <SubscribeArea />
        <NewsArticles />
        <ContactUs />
        <Footer  />
      </Suspense>
    </>
  )
}

export default Index

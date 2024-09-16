import React, { Suspense } from "react"
import "../../../../common/assets/css/index.css"
import HotelStyle from "../../hotel.style"
import Header from "../../header/header"
import Banner from "../../banner/banner"
import { Seo } from "../../../../common/components/seo"
import Cta from "../../cta/cta"
import Video from "../../video/video"
import NewsLetter from "../../newsletter/newsletter"
import Footer from "../../footer/footer"

const LazyAbout = React.lazy(() => import("../../about/about"))
const LazyEvents = React.lazy(() => import("../../events/events"))
const LazyFollowOnInstagram = React.lazy(() =>
  import("../../follow-on-instagram/follow-on-instagram")
)
const LazyTestimonials = React.lazy(() =>
  import("../../testimonials/testimonial")
)
const LazyRoomWrapper = React.lazy(() => import("../../room/room"))
const LazyServices = React.lazy(() => import("../../services/services"))

function Home() {
  return (
    <>
      <HotelStyle />
      <Seo />
      <Header />
      <Banner />
      <Suspense fallback={<div>Loading...</div>}>
        <LazyAbout />
        <LazyRoomWrapper />
      </Suspense>
      <Cta />
      <Video />
      <Suspense fallback={<div>Loading...</div>}>
        <LazyServices />
        <LazyEvents />
        <LazyTestimonials />
        <LazyFollowOnInstagram />
      </Suspense>
      <NewsLetter />
      <Footer />
    </>
  )
}

export default Home

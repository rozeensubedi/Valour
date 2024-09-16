import React, { lazy, Suspense } from "react"
import Service from "../../service/service"
import "../../../../common/assets/css/index.css"
import PortfolioStyle from "../../portfolio.style"
import ContactUs from "../../contact-us/contact-us"
import Banner from "../../banner/banner"
import Footer from "../../footer/footer"
import Header from "../../header/header"
import Counter from "../../counter/counter"
import Highlights from "../../highlights/highlights"
import Pricing from "../../pricing/pricing"




const AboutMe = lazy(() => import("../../about-me/about-me"))
const RecentWork = lazy(() => import("../../recent-works/recent-work"))
const Testimonials = lazy(() => import("../../testimonial/testimonial"))
const Blog = lazy(() => import("../../blog/blog"))
const MySkills = lazy(() => import("../../my-skills/my-skills"))
const Experience = lazy(() => import("../../experience/experience"))



function Index() {
  return (
    <>
      <PortfolioStyle />
      <Highlights />
      <Header />
      <Banner />
      <Counter />
      <Service />

      <Suspense fallback={<div>Loading...</div>}>
      <AboutMe />
      <MySkills />
      <Experience />
      <Testimonials />
      <RecentWork />
      </Suspense>

      <ContactUs />
      <Suspense fallback={<div>Loading...</div>}>
      <Blog />
      
      </Suspense>
      <Pricing />
      <Footer />
    </>
  )
}

export default Index

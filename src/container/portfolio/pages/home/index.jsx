import React, { lazy, Suspense } from "react"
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
import { Seo } from "../../../../common/components/seo"

// Lazy Loading

const AboutMe = lazy(() => import("../../about-me/about-me"))
const MySkills = lazy(() => import("../../my-skills/my-skills"))
const Experience = lazy(() => import("../../experience/experience"))
const Testimonials = lazy(() => import("../../testimonial/testimonial"))
const RecentWork = lazy(() => import("../../recent-works/recent-work"))
const Blog = lazy(() => import("../../blog/blog"))

function Index() {
  return (
    <>
      <PortfolioStyle />
      <Seo />
      <Highlights />
      <Header />
      <Banner />
      <Counter />
      <Service />
      <Suspense fallback={<></>}>
      <AboutMe />
      <MySkills />
      <Experience />
      <Testimonials />
      <RecentWork />
      </Suspense>
      <ContactUs />
     <Suspense fallback={<></>}>
     <Blog />
     </Suspense>
      <Pricing />
      <Footer />
    </>
  )
}

export default Index

import React, { useEffect, Suspense, lazy } from "react"
import HealthcareStyle from "../../healthcare.style"
import Header from "../../header/header"
import Footer from "../../footer/footer"
import "../../../../common/assets/css/index.css"
import AOS from "aos"
import "aos/dist/aos.css"
import { Seo } from "../../../../common/components/seo"
import Banner from "../../banner/banner";
import Categories from "../../categories/categories"
import About from "../../about/about"
import Service from "../../services/services"
import ContactUs from "../../contact/contact"
import Cta from "../../cta/cta"

const Faq = lazy(() => import("../../faq/faq"))
const Testimonials = lazy(() => import("../../testimonial/testimonial"))
const Counter = lazy(() => import("../../counter/counter"))
const Team = lazy(() => import("../../team/team"))
const Partner = lazy(() => import("../../partner/partner"))
const LatestBlog = lazy(() => import("../../latest-post/latest-post"))

function Index() {
  useEffect(() => {
    AOS.init({ duration: 2000 }) // Adjust the duration as needed
  }, [])

  return (
    <>
      <HealthcareStyle />
      <Seo />
      <Header />
      <Banner />
      <Categories />
      <About />
      <Service />

      <Suspense fallback={<></>}>
        <Faq />
        <Testimonials />
      </Suspense>
        <ContactUs />
        <Suspense fallback={<></>}>
        <Counter />
        <Team />
        <Partner />
        </Suspense>
        <Cta />
        <Suspense fallback={<></>}>
        <LatestBlog />
      </Suspense>
      <Footer />
    </>
  )
}

export default Index

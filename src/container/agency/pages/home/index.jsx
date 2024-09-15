import React, { lazy, Suspense } from "react"
import GlobalStyle from "../../agency.style"
import Highlights from "../../highlights/highlights"
import Header from "../../header/header"
import Banner from "../../banner/banner"
import "../../../../common/assets/css/index.css"
import { Seo } from "../../../../common/components/seo"
import Blog from "../../blog/blog"
import LetsWorkTogether from "../../lets-work-together/lets-work-together"
import About from "../../about/about"
import Service from "../../service/service"
import Footer from "../../footer/footer"

const Featured = lazy(() => import("../../featured/featured"))
const Clients = lazy(() => import("../../partner/clients"))
const Testimonial = lazy(() => import("../../testimonial/testimonial"))
const Pricing = lazy(() => import("../../pricing/pricing"))
const Faq = lazy(() => import("../../faq/faq"))
const Team = lazy(() => import("../../team/team"))
const CaseStudy = lazy(() => import("../../case-study/case-study"))

function Index() {
  return (
    <>
      <GlobalStyle />
      <Seo />
      <Highlights />
      <Header />
      <Banner />
      <About />

      <Suspense fallback={<></>}>
        <Featured />
        <Clients />
        <Testimonial />
      </Suspense>
      <Service />
      <Suspense fallback={<></>}>
        <Pricing />
        <Faq />
        <Team />
        <CaseStudy />
        <Blog />
      </Suspense>
      <LetsWorkTogether />

      <Footer />
    </>
  )
}

export default Index

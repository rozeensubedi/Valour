import React, { lazy, Suspense } from "react"
import GlobalStyle from "../../agency.style"
import Highlights from "../../highlights/highlights"
import Header from "../../header/header"
import { data } from "../../../../common/data/Agency"
import Banner from "../../banner/banner"
import "../../../../common/assets/css/index.css"
import { Seo } from "../../../../common/components/seo"
import Blog from "../../blog/blog"
import LetsWorkTogether from "../../lets-work-together/lets-work-together"

const About = lazy(() => import("../../about/about"))
const Featured = lazy(() => import("../../featured/featured"))
const Clients = lazy(() => import("../../partner/clients"))
const Testimonial = lazy(() => import("../../testimonial/testimonial"))
const Service = lazy(() => import("../../service/service"))
const Pricing = lazy(() => import("../../pricing/pricing"))
const Faq = lazy(() => import("../../faq/faq"))
const Team = lazy(() => import("../../team/team"))
const CaseStudy = lazy(() => import("../../case-study/case-study"))
const Footer = lazy(() => import("../../footer/footer"))

function Index() {
  return (
    <>
      <GlobalStyle />
      <Seo />
      <Highlights />
      <Header />
      <Banner />
      <Suspense fallback={<></>}>
        <About />
        <Featured />
        <Clients />
        <Testimonial />
        <Service />
        <Pricing />
        <Faq />
        <Team />
        <CaseStudy />
        <Blog />
        <LetsWorkTogether />
        <Footer />
      </Suspense>
    </>
  )
}

export default Index

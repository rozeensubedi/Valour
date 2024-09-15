import React, { lazy, Suspense } from "react"
import IntroToUs from "../../intro/intro-to-us"
import "../../../../common/assets/css/index.css"
import CryptoGlobalStyle from "../../crypto.style"
import Banner from "../../banner/banner"
import Header from "../../header/header"
import { Seo } from "../../../../common/components/seo"
import Highlights from "../../highlights/highlights"
import ContactUs from "../../contact-us/contact-us"
import Footer from "../../footer/footer"
import About from "../../about/about"
import Roadmap from "../../roadmap/roadmap"

const GetStarted = lazy(() => import("../../get-started/get-started"))
const SaleCountdown = lazy(() => import("../../sale-countdown/sale-countdown"))
const OurPartners = lazy(() => import("../../our-partners/our-partners"))
const OurApp = lazy(() => import("../../our-app/our-app"))
const Blogs = lazy(() => import("../../blogs/blogs"))

const Faq = lazy(() => import("../../faq/faq"))
const Team = lazy(() => import("../../team/team"))
const MarketUpdate = lazy(() => import("../../market-update/market-update"))


function Home() {
  return (
    <>
      <CryptoGlobalStyle />
      <Seo />
      <Highlights />
      <Header />
      <Banner />
      <About />

      <Suspense fallback={<div>Loading...</div>}>
        <MarketUpdate />
      </Suspense>

      <Roadmap />
      <IntroToUs />

      <Suspense fallback={<div>Loading...</div>}>
        <OurPartners />
        <SaleCountdown />
        <OurApp />
        <GetStarted />
        <Team />
        <Faq />
      </Suspense>

      <ContactUs />

      <Suspense fallback={<div>Loading...</div>}>
        <Blogs />
      </Suspense>

      <Footer />
    </>
  )
}

export default Home

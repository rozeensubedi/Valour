import React, { lazy, Suspense } from "react"
import IntroToUs from "../../intro/intro-to-us"
import "../../../../common/assets/css/index.css"
import CryptoGlobalStyle from "../../crypto.style"
import Banner from "../../banner/banner"
import Header from "../../header/header"
import { Seo } from "../../../../common/components/seo"
import data from "../../../../common/data/crypto"
import Highlights from "../../highlights/highlights"

// Lazy load components
const GetStarted = lazy(() => import("../../get-started/get-started"))
const SaleCountdown = lazy(() => import("../../sale-countdown/sale-countdown"))
const OurPartners = lazy(() => import("../../our-partners/our-partners"))
const OurApp = lazy(() => import("../../our-app/our-app"))
const Blogs = lazy(() => import("../../blogs/blogs"))
const About = lazy(() => import("../../about/about"))
const Faq = lazy(() => import("../../faq/faq"))
const Team = lazy(() => import("../../team/team"))
const MarketUpdate = lazy(() => import("../../market-update/market-update"))
const Roadmap = lazy(() => import("../../roadmap/roadmap"))
const ContactUs = lazy(() => import("../../contact-us/contact-us"))
const Footer = lazy(() => import("../../footer/footer"))

function Home() {
  return (
    <>
      <CryptoGlobalStyle />
      <Seo />
      <Highlights/>
      <Header navList={data.navList} logoImage={data.LogoImage} />
      <Banner cryptoLogo={data.cryptoLogo} bannerImage={data.bannerImage} />
      <Suspense fallback={<div>Loading...</div>}>
        <About aboutItems={data.aboutItems} aboutImage={data.aboutImage} />
        <MarketUpdate tableItems={data.tableItems} />
        <Roadmap />
        <IntroToUs introList={data.introList} />
        <OurPartners partners={data.ourPartners} />
        <SaleCountdown tokenSaleList={data.tokenSaleList} />
        <OurApp ourAppFeatures={data.ourAppFeatures} appsLogo={data.appsLogo} />
        <GetStarted getStartedSteps={data.getStartedSteps} />
        <Team teamList={data.teamList}/>
        <Faq faqOne={data.faqsOne} faqTwo={data.faqsTwo}/>
        <ContactUs getInTouch={data.getInTouch}/>
        <Blogs blogItems={data.blogItems}/>
        <Footer logoImage={data.LogoImage} footerList={data.footerList}/>

      </Suspense>
    </>
  )
}

export default Home

import React, { Suspense, lazy } from "react"
import Banner from "../../banner/banner"
import Header from "../../header/header"
import "../../../../common/assets/css/index.css"
import CharityGlobalStyle from "../../charity.style"
import Footer from "../../footer/footer"
import { Seo } from "../../../../common/components/seo"
import DonateNow from "../../donate-now/donate-now"
import Newsletter from "../../newsletter/newsletter"

const About = lazy(() => import("../../about/about"))
const OurService = lazy(() => import("../../our-services/our-service"))
const PopularCauses = lazy(() => import("../../popular-causes/popular-causes"))
const Counter = lazy(() => import("../../counter/counter"))

const Team = lazy(() => import("../../team/team"))
const Testimonial = lazy(() => import("../../testimonial/testimonial"))
const CostCalculator = lazy(() => import("../../cost-calculator/cost-calculator"))
const Faq = lazy(() => import("../../faq/faq"))

const LatestBlog = lazy(() => import("../../latest-blog/latest-blog"))

function Index() {
  return (
    <>
      <CharityGlobalStyle />
      <Seo />
      <Banner />
      <Header />

      <Suspense fallback={<div>Loading...</div>}>
        <About />
        <OurService />
        <PopularCauses />
        <Counter />
      </Suspense>

      <DonateNow />

      <Suspense fallback={<div>Loading...</div>}>
        <Team />
        <Testimonial />
        <CostCalculator />
        <Faq />
      </Suspense>

      <Newsletter />

      <Suspense fallback={<div>Loading...</div>}>
        <LatestBlog />
      </Suspense>

      <Footer />
    </>
  )
}

export default Index

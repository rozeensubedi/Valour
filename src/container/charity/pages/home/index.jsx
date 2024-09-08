import React, { Suspense, lazy } from 'react';
import Banner from "../../banner/banner"
import Header from "../../header/header"
import "../../../../common/assets/css/index.css"
import CharityGlobalStyle from "../../charity.style"
import { Seo } from '../../../../common/components/seo';

const About = lazy(() => import("../../about/about"))
const OurService = lazy(() => import("../../our-services/our-service"))
const PopularCauses = lazy(() => import("../../popular-causes/popular-causes"))
const Counter = lazy(() => import("../../counter/counter"))
const DonateNow = lazy(() => import("../../donate-now/donate-now"))
const Team = lazy(() => import("../../team/team"))
const Testimonial = lazy(() => import("../../testimonial/testimonial"))
const CostCalculator = lazy(() =>
  import("../../cost-calculator/cost-calculator")
)
const Faq = lazy(() => import("../../faq/faq"))
const Newsletter = lazy(() => import("../../newsletter/newsletter"))
const LatestBlog = lazy(() => import("../../latest-blog/latest-blog"))
const Footer = lazy(() => import("../../footer/footer"))

function Index() { 
  return (
    <>
      <CharityGlobalStyle />
      <Seo/>
      <Banner />
      <Header />
      <Suspense fallback={<></>}>
        <About />
        <OurService />
        <PopularCauses />
        <Counter />
        <DonateNow />
        <Team />
        <Testimonial  />
        <CostCalculator />
        <Faq />
        <Newsletter />
        <LatestBlog />
        <Footer />
      </Suspense>
    </>
  )
}

export default Index

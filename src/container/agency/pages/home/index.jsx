import React, { lazy, Suspense } from "react"
import GlobalStyle from "../../agency.style"
import Highlights from "../../highlights/highlights"
import Header from "../../header/header"
import { data } from "../../../../common/data/Agency"
import Banner from "../../banner/banner"
import "../../../../common/assets/css/index.css"
import {Seo} from "../../../../common/components/seo";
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
      <Seo/>
      <Highlights/>
      <Header icons={data.icons[0]} navbarItems={data.navbar} socialLinks={data.socialLinks}/>
      <Banner headerBanner={data.headerBanner} />
      <Suspense fallback={<></>}>
        <About />
        <Featured featureList={data.bestFeatured} />
        <Clients clients={data.ourClient} />
        <Testimonial testimonials={data.testimonial} />
        <Service services={data.ourServices} />
        <Pricing pricingList={data.pricing} />
        <Faq faqs={data.faqs} />
        <Team expandableImages={data.expandableImages} />
        <CaseStudy/>
        <Blog/>
        <LetsWorkTogether/>
        <Footer
          socialLinks={data.socialLinks}
          quickLinks={data.navbar[1].navItems}
          importantLinks={data.importantLinks}
        />
      </Suspense>
    </>
  )
}

export default Index

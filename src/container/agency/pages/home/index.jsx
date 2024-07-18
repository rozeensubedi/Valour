import React, { lazy, Suspense } from "react"
import GlobalStyle from "../../agency.style"
import Header from "../../header/header"
import { data } from "../../../../common/data/Agency"
import Banner from "../../banner/banner"
import "../../../../common/assets/css/index.css"
import {Seo} from "../../../../common/components/seo";

const About = lazy(() => import("../../about/about"))
const Featured = lazy(() => import("../../featured/featured"))
const Clients = lazy(() => import("../../partner/clients"))
const Testimonial = lazy(() => import("../../testimonial/testimonial"))
const Service = lazy(() => import("../../service/service"))
const Pricing = lazy(() => import("../../pricing/pricing"))
const Faq = lazy(() => import("../../faq/faq"))
const Team = lazy(() => import("../../team/team"))
const Contact = lazy(() => import("../../contact-us/contact"))
const Footer = lazy(() => import("../../footer/footer"))

function Index({pageContext}) {
  const {siteMetadata} = pageContext;
  return (
    <>
      <GlobalStyle />
      <Seo
        title={siteMetadata.title}
        content={siteMetadata.content}
        author={siteMetadata.author}
      />
      <Header icons={data.icons[0]} navbarItems={data.navbar} />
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
        <Contact />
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

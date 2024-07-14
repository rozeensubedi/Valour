import React, { lazy, Suspense } from "react"
import GlobalStyle from "../../agency.style"
import Header from "../../header/header"
import { data } from "../../../../common/data/Agency"
import Banner from "../../banner/banner"
import "../../../../common/assets/css/index.css"
import { Helmet } from "react-helmet"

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

function Index() {
  return (
    <>
      <GlobalStyle />
      <Helmet>
        <title>{"Valour"}</title>
        <meta name="description" content="Valour Description" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Valour Title" />
        <meta property="og:title" content="Valour Title" />
        <meta property="og:description" content="Valour Description" />
        <meta property="og:url" content="https://www.valour-netlify.com/" />
        <link rel="canonical" href="https://www.valour-netlify.com/" />
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>👤</text></svg>"
        />
      </Helmet>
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

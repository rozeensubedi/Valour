import React, { Suspense } from "react"
import HostingStyle from "../../hosting.style"
import Header from "../../header/header"
import Banner from "../../banner/banner"
import "../../../../common/assets/css/index.css"
import { Seo } from "../../../../common/components/seo"
import Services from "../../services/services"
import RegisterNewDomain from "../../register-new-domain/register-new-domain"
import Cta from "../../cta/cta"
import SearchDomain from "../../search-domain/search-domain"
import Footer from "../../footer/footer"

// Lazy-loaded components
const LazyAbout = React.lazy(() => import("../../about/about"))

const LazyTeamSection = React.lazy(() => import("../../team/team"))
const LazyTestimonial = React.lazy(() =>
  import("../../testimonial/testimonial")
)
const LazyPricing = React.lazy(() => import("../../pricing/pricing"))
const LazyFaq = React.lazy(() => import("../../faq/faq"))
const LazyBlogSection = React.lazy(() =>
  import("../../blog-section/blog-section")
)
const LazyContactUs = React.lazy(() => import("../../contact-us/contact-us"))

function Hosting() {
  return (
    <>
      <HostingStyle />
      <Seo />
      <Header />
      <Banner />

      <Suspense fallback={<div></div>}>
        <LazyAbout />
      </Suspense>
      <Services />
      <RegisterNewDomain />
      <Cta />
      <Suspense fallback={<></>}>
        <LazyTeamSection />
        <LazyTestimonial />
        <LazyPricing />
        <LazyFaq />
      </Suspense>
      <SearchDomain />
      <Suspense>
        <LazyContactUs />
        <LazyBlogSection />
      </Suspense>

      <Footer />
    </>
  )
}

export default Hosting

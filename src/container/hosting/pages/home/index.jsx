import React, { Suspense } from "react"
import HostingStyle from "../../hosting.style"
import Header from "../../header/header"
import { data } from "../../../../common/data/hosting"
import Banner from "../../banner/banner"
import "../../../../common/assets/css/index.css"
import { Seo } from "../../../../common/components/seo"
// Lazy-loaded components
const LazyAbout = React.lazy(() => import("../../about/about"))
const LazyServices = React.lazy(() => import("../../services/services"))
const LazyRegisterNewDomain = React.lazy(() =>
  import("../../register-new-domain/register-new-domain")
)
const LazyCta = React.lazy(() => import("../../cta/cta"))
const LazyTeamSection = React.lazy(() => import("../../team/team"))
const LazyTestimonial = React.lazy(() =>
  import("../../testimonial/testimonial")
)
const LazyPricing = React.lazy(() => import("../../pricing/pricing"))
const LazyFaq = React.lazy(() => import("../../faq/faq"))
const LazySearchDomain = React.lazy(() =>
  import("../../search-domain/search-domain")
)
const LazyBlogSection = React.lazy(() =>
  import("../../blog-section/blog-section")
)
const LazyContactUs = React.lazy(() => import("../../contact-us/contact-us"))
const LazyFooter = React.lazy(() => import("../../footer/footer"))

function Hosting({ pageContext }) {
  return (
    <>
      <HostingStyle />
      <Seo />
      <Header />
      <Banner />

      <Suspense fallback={<div></div>}>
        <LazyAbout />
        <LazyServices />
        <LazyRegisterNewDomain />
        <LazyCta/>
        <LazyTeamSection />
        <LazyTestimonial />
        <LazyPricing />
        <LazyFaq />
        <LazySearchDomain />
        <LazyContactUs />
        <LazyBlogSection />
        <LazyFooter
          socialLinks={data.socialLinks}
          navItems={data.navItems}
          footerAcceptedPayments={data.footerAcceptedPayments}
        />
      </Suspense>
    </>
  )
}

export default Hosting

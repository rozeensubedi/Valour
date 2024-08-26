import React, { useEffect, Suspense, lazy } from "react"
import HealthcareStyle from "../../healthcare.style"
import Header from "../../header/header"
import Footer from "../../footer/footer"
import "../../../../common/assets/css/index.css"
import { data } from "../../../../common/data/healthcare"
import AOS from "aos"
import "aos/dist/aos.css"
import { Seo } from "../../../../common/components/seo"
const Banner = lazy(() => import("../../banner/banner"))
const Categories = lazy(() => import("../../categories/categories"))
const About = lazy(() => import("../../about/about"))
const Service = lazy(() => import("../../services/services"))
const Faq = lazy(() => import("../../faq/faq"))
const Testimonials = lazy(() => import("../../testimonial/testimonial"))
const ContactUs = lazy(() => import("../../contact/contact"))
const Counter = lazy(() => import("../../counter/counter"))
const Team = lazy(() => import("../../team/team"))
const Partner = lazy(() => import("../../partner/partner"))
const Cta = lazy(() => import("../../cta/cta"))
const LatestBlog = lazy(() => import("../../latest-post/latest-post"))

function Index({ pageContext }) {
  useEffect(() => {
    AOS.init({ duration: 2000 }) // Adjust the duration as needed
  }, [])

  return (
    <>
      <HealthcareStyle />
      <Seo />
      <Header navbar={data.navbar} />
      <Suspense fallback={<></>}>
        <Banner bannerContent={data.bannerContent} />
        <Categories category={data.category} />
        <About aboutSectionFeatures={data.aboutSectionFeatures} />
        <Service services={data.services} />
        <Faq faqs={data.faqs} />
        <Testimonials testimonials={data.testimonials} />
        <ContactUs />
        <Counter counterContent={data.counterContent} />
        <Team ourDoctors={data.ourDoctors} />
        <Partner ourPartners={data.ourPartners} />
        <Cta />
        <LatestBlog blogs={data.blogs} />
      </Suspense>
      <Footer
        navbar={data.navbar}
        blogs={data.blogs}
        socialLinks={data.socialLinks}
        popularServices={data.popularServices}
      />
    </>
  )
}

export default Index

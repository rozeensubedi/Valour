import React from "react"
import Layout from "../../layout"
import { data } from "../../../../common/data/hosting"
import PageImage from "../../../../common/assets/images/hosting/page-banner/support-page-image.webp"
import About from "../../about/about"
import Services from "../../services/services"
import Testimonial from "../../testimonial/testimonial"
import ContactUs from "../../contact-us/contact-us"

function SupportPage({pageContext}) {
  return (
    <Layout
      navItems={data.navItems}
      bannerSemiTitle="Hosting Support"
      bannerTitle="Expert And Friendly Hosting Support"
      bannerContent="Our support team is famous for being fast, friendly and helpful. Our customers confirm. "
      buttonText="Support"
      bannerImage={PageImage}
      bannerImageAlt="Page Banner Image"
      pageContext={pageContext}
    >
      <About aboutFeatureItems={data.aboutFeatureItems} />
      <Services ourServices={data.ourServices} />
      <ContactUs />
      <Testimonial testimonialItems={data.testimonialItems} />
    </Layout>
  )
}

export default SupportPage

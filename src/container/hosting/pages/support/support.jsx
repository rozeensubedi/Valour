import React from "react"
import Layout from "../../layout"
import { data } from "../../../../common/data/hosting"
import PageImage from "../../../../common/assets/images/hosting/page-banner/pagebanner-one.png"
import About from "../../about/about"
import Services from "../../services/services"
import Testimonial from "../../testimonial/testimonial"
import ContactUs from "../../contact-us/contact-us"

function SupportPage() {
  return (
    <Layout
      navItems={data.navItems}
      bannerSemiTitle="Hosting Support"
      bannerTitle="Expert And Friendly Hosting Support"
      bannerContent="Our support team is famous for being fast, friendly and helpful. Our customers confirm. "
      bannerButtonText="Support"
      bannerImage={PageImage}
      bannerImageAlt="Page Banner Image"
    >
      <About aboutFeatureItems={data.aboutFeatureItems} />
      <Services ourServices={data.ourServices} />
      <ContactUs />
      <Testimonial testimonialItems={data.testimonialItems} />
    </Layout>
  )
}

export default SupportPage

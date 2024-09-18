import React from "react"
import Layout from "../../layout"
import PlaceholderLandscape from "../../../../common/assets/images/placeholder-landscape.webp"
import About from "../../about/about"
import Services from "../../services/services"
import Testimonial from "../../testimonial/testimonial"
import ContactUs from "../../contact-us/contact-us"

function SupportPage() {
  return (
    <Layout
      bannerSemiTitle="Hosting Support"
      bannerTitle="Expert And Friendly Hosting Support"
      bannerContent="Our support team is famous for being fast, friendly and helpful. Our customers confirm. "
      buttonText="Support"
      bannerImage={PlaceholderLandscape}
      bannerImageAlt="Page Banner Image"
    >
      <About />
      <Services />
      <ContactUs />
      <Testimonial />
    </Layout>
  )
}

export default SupportPage

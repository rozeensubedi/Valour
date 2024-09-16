import React from "react"
import Layout from "../../layout"
import { data } from "../../../../common/data/hosting"
import ContactUs from "../../contact-us/contact-us"
import PageImage from "../../../../common/assets/images/hosting/page-banner/contact-page-image.webp"

function ContactPage({ pageContext }) {
  return (
    <Layout
      navItems={data.navItems}
      bannerSemiTitle="Get in Touch"
      bannerTitle="Contact Us"
      bannerContent="  Have questions or need assistance? Reach out to us for personalized support and solutions. We're here to help with any inquiries about our services and ensure your experience is seamless."
      buttonText="Ask a Question"
      bannerImage={PageImage}
      bannerImageAlt="Page Banner "
      pageContext={pageContext}
    >
      <ContactUs />
    </Layout>
  )
}

export default ContactPage

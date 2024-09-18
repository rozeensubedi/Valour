import React from "react"
import Layout from "../../layout"
import ContactUs from "../../contact-us/contact-us"
import PlaceholderLandscape from "../../../../common/assets/images/placeholder-landscape.webp"

function ContactPage() {
  return (
    <Layout
      bannerSemiTitle="Get in Touch"
      bannerTitle="Contact Us"
      bannerContent="  Have questions or need assistance? Reach out to us for personalized support and solutions. We're here to help with any inquiries about our services and ensure your experience is seamless."
      buttonText="Ask a Question"
      bannerImage={PlaceholderLandscape}
      bannerImageAlt="Page Banner "
    >
      <ContactUs />
    </Layout>
  )
}

export default ContactPage

import React from "react"
import Layout from "../../layout"
import { data } from "../../../../common/data/hosting"
import ContactUs from "../../contact-us/contact-us"
import PageImage from "../../../../common/assets/images/hosting/page-banner/contact-page-image.webp"

function ContactPage({pageContext}) {
  return (
    <Layout
      navItems={data.navItems}
      bannerSemiTitle="Get in Touch"
      bannerTitle="Contact Us"
      bannerContent="ou can also do this by logging into a server directly, but
                    the process requires some technical knowledge since a single
                    mistake can break your entire site "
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

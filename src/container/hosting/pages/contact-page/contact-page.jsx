import React from "react"
import Layout from "../../layout"
import { data } from "../../../../common/data/hosting"
import ContactUs from "../../contact-us/contact-us"
import PageImage from "../../../../common/assets/images/hosting/page-banner/pagebanner-one.png"

function ContactPage() {
  return (
    <Layout
      navItems={data.navItems}
      bannerSemiTitle="Get in Touch"
      bannerTitle="Contact Us"
      bannerContent="ou can also do this by logging into a server directly, but
                    the process requires some technical knowledge since a single
                    mistake can break your entire site "
      bannerButtonText="Ask a Question"
      bannerImage={PageImage}
      bannerImageAlt="Page Banner Image"
    >
      <ContactUs />
    </Layout>
  )
}

export default ContactPage

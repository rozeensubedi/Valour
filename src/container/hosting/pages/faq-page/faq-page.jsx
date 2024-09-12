import React from "react"
import Layout from "../../layout"
import Faq from "../../faq/faq"
import { data } from "../../../../common/data/hosting"
import ContactUs from "../../contact-us/contact-us"
import PageImage from "../../../../common/assets/images/hosting/page-banner/faq-page-image.webp"

function FaqPage({pageContext}) {
  return (
    <Layout
      navItems={data.navItems}
      bannerSemiTitle="FAQ'S"
      bannerTitle="Frequently asked questions"
      bannerContent="ou can also do this by logging into a server directly, but
                    the process requires some technical knowledge since a single
                    mistake can break your entire site "
      buttonText="Ask a Question"
      bannerImage={PageImage}
      bannerImageAlt="Page Banner"
      pageContext={pageContext}
    >
      <Faq faq={data.faq} />
      <ContactUs />
    </Layout>
  )
}

export default FaqPage

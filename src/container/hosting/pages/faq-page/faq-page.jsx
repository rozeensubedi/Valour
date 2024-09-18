import React from "react"
import Layout from "../../layout"
import Faq from "../../faq/faq"
import ContactUs from "../../contact-us/contact-us"
import PlaceholderLandscape from "../../../../common/assets/images/placeholder-landscape.webp"

function FaqPage() {
  return (
    <Layout
      bannerSemiTitle="FAQ'S"
      bannerTitle="Frequently asked questions"
      bannerContent="ou can also do this by logging into a server directly, but
                    the process requires some technical knowledge since a single
                    mistake can break your entire site "
      buttonText="Ask a Question"
      bannerImage={PlaceholderLandscape}
      bannerImageAlt="Page Banner"
    >
      <Faq />
      <ContactUs />
    </Layout>
  )
}

export default FaqPage

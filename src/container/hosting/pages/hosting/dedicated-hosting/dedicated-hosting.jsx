import React from "react"
import Layout from "../../../layout"
import Faq from "../../../faq/faq"
import Pricing from "../../../pricing/pricing"
import Cta from "../../../cta/cta"
import PlaceholderLandscape from "../../../../../common/assets/images/placeholder-landscape.webp"
import SearchDomain from "../../../search-domain/search-domain"

function DedicatedHosting() {
  return (
    <Layout
      bannerSemiTitle="DEDICATED HOSTING"
      bannerTitle="Powerful Dedicated Hosting Solutions"
      bannerContent="Experience unmatched performance and control with our dedicated hosting plans. Perfect for high-traffic websites and resource-intensive applications."
      buttonText="Get Started"
      bannerImage={PlaceholderLandscape}
      bannerImageAlt="Dedicated Hosting Page Banner"
    >
      <Pricing />
      <Cta />
      <SearchDomain />
      <Faq />
    </Layout>
  )
}

export default DedicatedHosting

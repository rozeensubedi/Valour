import React from "react"
import Layout from "../../../layout"
import Faq from "../../../faq/faq"
import Pricing from "../../../pricing/pricing"
import Cta from "../../../cta/cta"
import PageImage from "../../../../../common/assets/images/hosting/page-banner/dedicated-page-image.webp"
import SearchDomain from "../../../search-domain/search-domain"

function DedicatedHosting({pageContext}) {
  return (
    <Layout
      bannerSemiTitle="DEDICATED HOSTING"
      bannerTitle="Powerful Dedicated Hosting Solutions"
      bannerContent="Experience unmatched performance and control with our dedicated hosting plans. Perfect for high-traffic websites and resource-intensive applications."
      buttonText="Get Started"
      bannerImage={PageImage}
      bannerImageAlt="Dedicated Hosting Page Banner"
      pageContext={pageContext}
    >
      <Pricing />
      <Cta />
      <SearchDomain />
      <Faq />
    </Layout>
  )
}

export default DedicatedHosting

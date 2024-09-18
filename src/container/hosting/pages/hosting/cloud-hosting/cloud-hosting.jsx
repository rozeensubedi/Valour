import React from "react"
import Layout from "../../../layout"
import Faq from "../../../faq/faq"
import Pricing from "../../../pricing/pricing"
import Cta from "../../../cta/cta"
import PlaceholderLandscape from "../../../../../common/assets/images/placeholder-landscape.webp"
import SearchDomain from "../../../search-domain/search-domain"

function CloudHosting() {
  return (
    <Layout
      bannerSemiTitle="CLOUD HOSTING"
      bannerTitle="Flexible and Scalable Cloud Hosting Solutions"
      bannerContent="Discover powerful cloud hosting solutions designed to meet the needs of growing businesses. Scale resources as needed and enjoy high performance and reliability."
      buttonText="Get Started"
      bannerImage={PlaceholderLandscape}
      bannerImageAlt="Cloud Hosting Page Banner"
    >
      <Pricing />
      <Cta />
      <SearchDomain />
      <Faq />
    </Layout>
  )
}

export default CloudHosting

import React from "react"
import Layout from "../../../layout"
import Faq from "../../../faq/faq"
import Pricing from "../../../pricing/pricing"
import Cta from "../../../cta/cta"
import PlaceholderLandscape from "../../../../../common/assets/images/placeholder-landscape.webp"
import SearchDomain from "../../../search-domain/search-domain"

function SharedHosting() {
  return (
    <Layout
      bannerSemiTitle="SHARED HOSTING"
      bannerTitle="Affordable Shared Hosting Solutions"
      bannerContent="Get reliable and affordable shared hosting plans with top-notch performance and support. Perfect for small to medium-sized websites looking to establish an online presence."
      buttonText="Get Started"
      bannerImage={PlaceholderLandscape}
      bannerImageAlt="Shared Hosting Page Banner Image"
    >
      <Pricing />
      <Cta />
      <SearchDomain />
      <Faq />
    </Layout>
  )
}

export default SharedHosting

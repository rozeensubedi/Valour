import React from "react"
import Layout from "../../../layout"
import Faq from "../../../faq/faq"
import Pricing from "../../../pricing/pricing"
import Cta from "../../../cta/cta"
import PageImage from "../../../../../common/assets/images/hosting/page-banner/wordpress-page-image.webp"
import SearchDomain from "../../../search-domain/search-domain"

function WordpressHosting({pageContext}) {
  return (
    <Layout
      bannerSemiTitle="WORDPRESS HOSTING"
      bannerTitle="Optimized WordPress Hosting Solutions"
      bannerContent="Power your website with our optimized WordPress hosting plans. Enjoy enhanced performance, security, and easy management for your WordPress site."
      buttonText="Get Started"
      bannerImage={PageImage}
      bannerImageAlt="WordPress Hosting Page Banner Image"
      pageContext={pageContext}
    >
      <Pricing />
      <Cta />
      <SearchDomain />
      <Faq />
    </Layout>
  )
}

export default WordpressHosting

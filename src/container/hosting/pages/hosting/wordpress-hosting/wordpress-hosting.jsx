import React from "react"
import Layout from "../../../layout"
import Faq from "../../../faq/faq"
import Pricing from "../../../pricing/pricing"
import { data } from "../../../../../common/data/hosting"
import Cta from "../../../cta/cta"
import PageImage from "../../../../../common/assets/images/hosting/page-banner/wordpress-page-image.webp"
import SearchDomain from "../../../search-domain/search-domain"

function WordpressHosting({pageContext}) {
  return (
    <Layout
      navItems={data.navItems}
      bannerSemiTitle="WORDPRESS HOSTING"
      bannerTitle="Optimized WordPress Hosting Solutions"
      bannerContent="Power your website with our optimized WordPress hosting plans. Enjoy enhanced performance, security, and easy management for your WordPress site."
      buttonText="Get Started"
      bannerImage={PageImage}
      bannerImageAlt="WordPress Hosting Page Banner Image"
      pageContext={pageContext}
    >
      <Pricing pricing={data.pricing} />
      <Cta ctaItems={data.ctaItems} />
      <SearchDomain domainList={data.domainList} />
      <Faq faq={data.faq} />
    </Layout>
  )
}

export default WordpressHosting

import React from "react"
import Layout from "../../../layout"
import Faq from "../../../faq/faq"
import Pricing from "../../../pricing/pricing"
import { data } from "../../../../../common/data/hosting"
import Cta from "../../../cta/cta"
import PageImage from "../../../../../common/assets/images/hosting/page-banner/dedicated-page-image.webp"
import SearchDomain from "../../../search-domain/search-domain"

function DedicatedHosting({pageContext}) {
  return (
    <Layout
      navItems={data.navItems}
      bannerSemiTitle="DEDICATED HOSTING"
      bannerTitle="Powerful Dedicated Hosting Solutions"
      bannerContent="Experience unmatched performance and control with our dedicated hosting plans. Perfect for high-traffic websites and resource-intensive applications."
      buttonText="Get Started"
      bannerImage={PageImage}
      bannerImageAlt="Dedicated Hosting Page Banner"
      pageContext={pageContext}
    >
      <Pricing pricing={data.pricing} />
      <Cta ctaItems={data.ctaItems} />
      <SearchDomain domainList={data.domainList} />
      <Faq faq={data.faq} />
    </Layout>
  )
}

export default DedicatedHosting

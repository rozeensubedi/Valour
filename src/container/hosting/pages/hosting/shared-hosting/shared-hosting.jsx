import React from "react"
import Layout from "../../../layout"
import Faq from "../../../faq/faq"
import Pricing from "../../../pricing/pricing"
import { data } from "../../../../../common/data/hosting"
import Cta from "../../../cta/cta"
import PageImage from "../../../../../common/assets/images/hosting/page-banner/shared-page-image.webp"
import SearchDomain from "../../../search-domain/search-domain"

function SharedHosting({pageContext}) {
  return (
    <Layout
      navItems={data.navItems}
      bannerSemiTitle="SHARED HOSTING"
      bannerTitle="Affordable Shared Hosting Solutions"
      bannerContent="Get reliable and affordable shared hosting plans with top-notch performance and support. Perfect for small to medium-sized websites looking to establish an online presence."
      buttonText="Get Started"
      bannerImage={PageImage}
      bannerImageAlt="Shared Hosting Page Banner Image"
      pageContext={pageContext}
    >
      <Pricing pricing={data.pricing} />
      <Cta ctaItems={data.ctaItems} />
      <SearchDomain domainList={data.domainList} />
      <Faq faq={data.faq} />
    </Layout>
  )
}

export default SharedHosting

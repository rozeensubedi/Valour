import React from "react"
import Layout from "../../../layout"
import Faq from "../../../faq/faq"
import Pricing from "../../../pricing/pricing"
import { data } from "../../../../../common/data/hosting"
import Cta from "../../../cta/cta"
import PageImage from "../../../../../common/assets/images/hosting/page-banner/vps-page-image.webp"
import SearchDomain from "../../../search-domain/search-domain"

function VpsHosting({pageContext}) {
  return (
    <Layout
      navItems={data.navItems}
      bannerSemiTitle="VPS HOSTING"
      bannerTitle="Flexible VPS Hosting Solutions"
      bannerContent="Take control of your hosting environment with our powerful VPS hosting plans. Enjoy dedicated resources, root access, and scalability for your growing business needs."
      buttonText="Get Started"
      bannerImage={PageImage}
      bannerImageAlt="VPS Hosting Page Banner Image"
      pageContext={pageContext}
    >
      <Pricing pricing={data.pricing} />
      <Cta ctaItems={data.ctaItems} />
      <SearchDomain domainList={data.domainList} />
      <Faq faq={data.faq} />
    </Layout>
  )
}

export default VpsHosting

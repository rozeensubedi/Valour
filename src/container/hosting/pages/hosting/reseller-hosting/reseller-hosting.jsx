import React from "react"
import Layout from "../../../layout"
import Faq from "../../../faq/faq"
import Pricing from "../../../pricing/pricing"
import Cta from "../../../cta/cta"
import PageImage from "../../../../../common/assets/images/hosting/page-banner/reseller-page-image.webp"
import SearchDomain from "../../../search-domain/search-domain"

function ResellerHosting() {
  return (
    <Layout
      bannerSemiTitle="RESELLER HOSTING"
      bannerTitle="Flexible Reseller Hosting Plans"
      bannerContent="Start your own web hosting business with our flexible reseller hosting plans. Offer hosting to your clients with ease and manage accounts through an intuitive control panel."
      buttonText="Get Started"
      bannerImage={PageImage}
      bannerImageAlt="Reseller Hosting Page Banner Image"
    >
      <Pricing />
      <Cta />
      <SearchDomain />
      <Faq />
    </Layout>
  )
}

export default ResellerHosting

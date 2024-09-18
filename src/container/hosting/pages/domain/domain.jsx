import React from "react"
import Layout from "../../layout"
import SearchDomain from "../../search-domain/search-domain"
import RegisterNewDomain from "../../register-new-domain/register-new-domain"
import Faq from "../../faq/faq"
import PlaceholderLandscape from "../../../../common/assets/images/placeholder-landscape.webp"

function Domain() {
  return (
    <Layout
      bannerSemiTitle="Domain"
      bannerTitle="Find Your Perfect Domain"
      bannerContent="Search for the perfect domain name for your website. Our domain search tool makes it easy to find the right name and get your website up and running quickly."
      buttonText="Search Domains"
      bannerImage={PlaceholderLandscape}
      bannerImageAlt="Domain Page Banner"
    >
      <SearchDomain />
      <RegisterNewDomain />
      <Faq />
    </Layout>
  )
}

export default Domain

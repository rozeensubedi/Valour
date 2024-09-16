import React from "react"
import Layout from "../../layout"
import SearchDomain from "../../search-domain/search-domain"
import RegisterNewDomain from "../../register-new-domain/register-new-domain"
import Faq from "../../faq/faq"
import { data } from "../../../../common/data/hosting"
import PageImage from "../../../../common/assets/images/hosting/page-banner/domain-image.webp"

function Domain({pageContext}) {
  return (
    <Layout
      navItems={data.navItems}
      bannerSemiTitle="Domain"
      bannerTitle="Find Your Perfect Domain"
      bannerContent="Search for the perfect domain name for your website. Our domain search tool makes it easy to find the right name and get your website up and running quickly."
      buttonText="Search Domains"
      bannerImage={PageImage}
      bannerImageAlt="Domain Page Banner"
      pageContext={pageContext}
    >
      <SearchDomain domainList={data.domainList} />
      <RegisterNewDomain
        domainListOne={data.domainListOne}
        domainListTwo={data.domainListTwo}
      />
      <Faq faq={data.faq} />
    </Layout>
  )
}

export default Domain

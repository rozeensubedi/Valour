import React from 'react'
import Layout from '../../../layout';
import Faq from '../../../faq/faq';
import Pricing from '../../../pricing/pricing';
import { data } from '../../../../../common/data/hosting';
import Cta from '../../../cta/cta';
import PageImage from "../../../../../common/assets/images/hosting/page-banner/pagebanner-one.png"

function CloudHosting() {
  return (
    <Layout
    navItems={data.navItems}
    bannerSemiTitle="CLOUD HOSTING"
    bannerTitle="Flexible and Scalable Cloud Hosting Solutions"
    bannerContent="Discover powerful cloud hosting solutions designed to meet the needs of growing businesses. Scale resources as needed and enjoy high performance and reliability."
    bannerButtonText="Get Started"
      bannerImage={PageImage}
      bannerImageAlt="Cloud Hosting Page Banner Image"
    >
        <div className="wrapper">
            <Pricing pricing={data.pricing}/>
            <Cta ctaItems={data.ctaItems}/>
            <Faq faq={data.faq}/>
        </div>
    </Layout>
  )
}

export default CloudHosting
import React from 'react'
import Layout from '../../../layout';
import Faq from '../../../faq/faq';
import Pricing from '../../../pricing/pricing';
import { data } from '../../../../../common/data/hosting';
import Cta from '../../../cta/cta';
import PageImage from "../../../../../common/assets/images/hosting/page-banner/pagebanner-one.png"

function DedicatedHosting() {
  return (
    <Layout
    navItems={data.navItems}
    bannerSemiTitle="DEDICATED HOSTING"
    bannerTitle="Powerful Dedicated Hosting Solutions"
    bannerContent="Experience unmatched performance and control with our dedicated hosting plans. Perfect for high-traffic websites and resource-intensive applications."
    bannerButtonText="Get Started"
    bannerImage={PageImage}
    bannerImageAlt="Dedicated Hosting Page Banner Image"
    >
        <div className="wrapper">
            <Pricing pricing={data.pricing}/>
            <Cta ctaItems={data.ctaItems}/>
            <Faq faq={data.faq}/>
        </div>
    </Layout>
  )
}

export default DedicatedHosting
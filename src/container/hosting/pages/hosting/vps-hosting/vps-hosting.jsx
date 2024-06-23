import React from 'react'
import Layout from '../../../layout';
import Faq from '../../../faq/faq';
import Pricing from '../../../pricing/pricing';
import { data } from '../../../../../common/data/hosting';
import Cta from '../../../cta/cta';
import PageImage from "../../../../../common/assets/images/hosting/page-banner/pagebanner-one.png"

function VpsHosting() {
  return (
    <Layout
    navItems={data.navItems}
      bannerSemiTitle="VPS HOSTING"
      bannerTitle="Flexible VPS Hosting Solutions"
      bannerContent="Take control of your hosting environment with our powerful VPS hosting plans. Enjoy dedicated resources, root access, and scalability for your growing business needs."
      bannerButtonText="Get Started"
      bannerImage={PageImage}
      bannerImageAlt="VPS Hosting Page Banner Image"
    >
        <div className="wrapper">
            <Pricing pricing={data.pricing}/>
            <Cta ctaItems={data.ctaItems}/>
            <Faq faq={data.faq}/>
        </div>
    </Layout>
  )
}

export default VpsHosting
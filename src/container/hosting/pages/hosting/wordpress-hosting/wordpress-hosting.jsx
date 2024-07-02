import React from 'react'
import Layout from '../../../layout';
import Faq from '../../../faq/faq';
import Pricing from '../../../pricing/pricing';
import { data } from '../../../../../common/data/hosting';
import Cta from '../../../cta/cta';
import PageImage from "../../../../../common/assets/images/hosting/page-banner/pagebanner-one.png"


function WordpressHosting() {
  return (
    <Layout
    navItems={data.navItems}
      bannerSemiTitle="WORDPRESS HOSTING"
      bannerTitle="Optimized WordPress Hosting Solutions"
      bannerContent="Power your website with our optimized WordPress hosting plans. Enjoy enhanced performance, security, and easy management for your WordPress site."
      bannerButtonText="Get Started"
      bannerImage={PageImage}
      bannerImageAlt="WordPress Hosting Page Banner Image"
      buttonText={'View More'}
   >
        <div className="wrapper">
            <Pricing pricing={data.pricing}/>
            <Cta ctaItems={data.ctaItems}/>
            <Faq faq={data.faq}/>
        </div>
    </Layout>
  )
}

export default WordpressHosting
import React from 'react'
import Layout from '../../../layout';
import Faq from '../../../faq/faq';
import Pricing from '../../../pricing/pricing';
import { data } from '../../../../../common/data/hosting';
import Cta from '../../../cta/cta';

function WordpressHosting() {
  return (
    <Layout>
        <div className="wrapper">
            <Pricing pricing={data.pricing}/>
            <Cta ctaItems={data.ctaItems}/>
            <Faq faq={data.faq}/>
        </div>
    </Layout>
  )
}

export default WordpressHosting
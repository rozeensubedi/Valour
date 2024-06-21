import React from 'react'
import Layout from '../../layout';
import { data } from '../../../../common/data/hosting';
import About from '../../about/about';
import TeamSection from '../../team/team';
import Faq from '../../faq/faq';

function AboutUs() {
  return (
    <Layout>
        <div className="wrapper">
            <About aboutFeatureItems={data.aboutFeatureItems}/>
            <TeamSection teamList={data.teamList}/>
            <Faq faq={data.faq}/>
        </div>
    </Layout>
  )
}

export default AboutUs
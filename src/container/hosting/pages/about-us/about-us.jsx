import React from 'react'
import Layout from '../../layout';
import About from '../../about/about';
import TeamSection from '../../team/team';
import Faq from '../../faq/faq';
import PageImage from "../../../../common/assets/images/hosting/page-banner/pagebanner-one.png"

function AboutUs({pageContext}) {
  return (
    <Layout
    bannerSemiTitle={'About Us'}
    bannerTitle="About Us"
    bannerContent="Learn more about our company, our mission, and the dedicated team behind our services. We are committed to providing the best hosting solutions and support to help your business succeed."
    buttonText="Contact Us"
    bannerImage={PageImage}
    bannerImageAlt="About Us Page Banner"
    pageContext={pageContext}
    >
        <div className="wrapper">
            <About />
            <TeamSection />
            <Faq />
        </div>
    </Layout>
  )
}

export default AboutUs
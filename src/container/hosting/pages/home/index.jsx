import React from 'react'
import HostingStyle from '../../hosting.style'
import Header from '../../header/header'
import { data } from '../../../../common/data/hosting'
import Banner from '../../banner/banner'
import About from '../../about/about'
import Services from '../../services/services'
import RegisterNewDomain from '../../register-new-domain/register-new-domain'
import Cta from '../../cta/cta'
import TeamSection from '../../team/team'
import Pricing from '../../pricing/pricing'
import Faq from '../../faq/faq'
import SearchDomain from '../../search-domain/search-domain'
import ContactUs from '../../contact-us/contact-us'
import BlogSection from '../../blog-section/blog-section'
import Footer from '../../footer/footer'
import Testimonial from '../../testimonial/testimonial'
import '../../../../common/assets/css/index.css';

function Hosting() {
  return (
    <>
    <HostingStyle/>
    <Header navItems={data.navItems}/>
    <Banner bannerFeatureItems={data.bannerFeatureItems}/>
    <About aboutFeatureItems={data.aboutFeatureItems}/>
    <Services ourServices={data.ourServices}/>
    <RegisterNewDomain
    domainListOne={data.domainListOne}
    domainListTwo={data.domainListTwo}
    />
  <Cta ctaItems={data.ctaItems}/>
  <TeamSection teamList={data.teamList}/>
  <Testimonial testimonialItems={data.testimonialItems}/>
  <Pricing pricing={data.pricing}/>
  <Faq faq={data.faq}/>
  <SearchDomain domainList={data.domainList}/>
  <ContactUs/>
  <BlogSection blogItems={data.blogItems}/>
  <Footer navItems={data.navItems}
  footerAcceptedPayments={data.footerAcceptedPayments}/>
    </>
  )
}

export default Hosting
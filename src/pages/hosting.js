import React from 'react'
import HostingStyle from '../container/hosting/hosting.style'
import Banner from "../container/hosting/banner/banner"
import Services from '../container/hosting/services/services'
import RegisterNewDomain from '../container/hosting/register-new-domain/register-new-domain'
import Cta from '../container/hosting/cta/cta'
import TeamSection from '../container/hosting/team/team'
import SearchDomain from '../container/hosting/search-domain/search-domain'
import ContactUs from '../container/hosting/contact-us/contact-us'
import Testimonial from '../container/hosting/testimonial/testimonial'
import About from '../container/hosting/about/about'
import Faq from '../container/hosting/faq/faq'
import Pricing from '../container/hosting/pricing/pricing'
import BlogSection from '../container/hosting/blog-section/blog-section'
import Header from '../container/hosting/header/header'
import Footer from '../container/hosting/footer/footer'

function Hosting() {
  return (
    <div id="hosting-theme">
      <HostingStyle/>
      <Header/>
      <Banner/>
      <About/>
      <Services/>
      <RegisterNewDomain/>
      <Cta/>
      <TeamSection/>
      <Testimonial/>
      <Pricing/>
      <Faq/>
      <SearchDomain/>
      <ContactUs/>
      <BlogSection/>
      <Footer/>
    </div>
  )
}

export default Hosting
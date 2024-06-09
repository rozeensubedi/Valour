import React from 'react'
import Header from '../container/agency/header/header'
import About from '../container/agency/about/about'
import Testimonial from '../container/agency/testimonial/testimonial'
import Clients from '../container/agency/partner/clients'
import { PricingStyleWrapper } from '../container/agency/pricing/pricing.style'
import Pricing from '../container/agency/pricing/pricing'
import GlobalStyle from '../container/agency/agency.style'
import Service from '../container/agency/service/service'
import Faq from '../container/agency/faq/faq'
import Banner from '../container/agency/banner/banner'
import Team from '../container/agency/team/team'
import Contact from '../container/agency/contact-us/contact'
import Footer from '../container/agency/footer/footer'
import Featured from '../container/agency/featured/featured'

function Agency() {
  return (
    <div id='agency-theme'>
      <GlobalStyle/>
      <Header/>
      <Banner/>
      <About/>
      <Featured/>
      <Clients/>
      <Testimonial/>
      <Service/>
      <Pricing/>
      <Faq/>
      <Team/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default Agency
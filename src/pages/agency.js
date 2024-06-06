import React from 'react'
import Header from '../container/agency/header/header'
import About from '../container/agency/about/about'
import Testimonial from '../container/agency/testimonial/testimonial'
import Clients from '../container/agency/testimonial/clients'
import { PricingStyleWrapper } from '../container/agency/pricing/pricing.style'
import Pricing from '../container/agency/pricing/pricing'
import GlobalStyle from '../container/agency/agency.style'
import Service from '../container/agency/service/service'
import WhyUs from '../container/agency/why-us/why-us'
import Banner from '../container/agency/banner/banner'
import AgencyServices from '../container/agency/agency-services/agency-services'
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
      <Testimonial/>
      {/* <Clients/> */}
      <Service/>
      <Pricing/>
      <WhyUs/>
      <AgencyServices/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default Agency
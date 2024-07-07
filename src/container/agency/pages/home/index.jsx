import React from 'react'
import GlobalStyle from '../../agency.style'
import Header from '../../header/header'
import { data } from '../../../../common/data/Agency'
import Banner from '../../banner/banner'
import About from '../../about/about'
import Featured from '../../featured/featured'
import Clients from '../../partner/clients'
import Testimonial from '../../testimonial/testimonial'
import Service from '../../service/service'
import Pricing from '../../pricing/pricing'
import Faq from '../../faq/faq'
import Team from '../../team/team'
import Contact from '../../contact-us/contact'
import Footer from '../../footer/footer'
import '../../../../common/assets/css/index.css'

function Index() {
  return (
    <>
    <GlobalStyle/>
    <Header
    icons={data.icons[0]}
    navbarItems={data.navbar}
    />
    <Banner
    headerBanner={data.headerBanner}
    />
    <About/>
    <Featured featureList={data.bestFeatured}/>
    <Clients clients={data.ourClient}/>
    <Testimonial testimonials={data.testimonial}/>
    <Service services={data.ourServices}/>
    <Pricing pricingList={data.pricing}/>
    <Faq faqs={data.faqs}/>
    <Team expandableImages={data.expandableImages}/>
    <Contact />
    <Footer
    socialLinks={data.socialLinks}
    quickLinks={data.navbar[1].navItems}
    importantLinks={data.importantLinks}
    />
    </>
  )
}

export default Index
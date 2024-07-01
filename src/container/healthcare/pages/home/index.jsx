import React from 'react'
import HealthcareStyle from '../../healthcare.style'
import Header from '../../header/header'
import Banner from '../../banner/banner'
import Categories from '../../categories/categories'
import About from '../../about/about'
import Service from '../../services/services'
import Faq from '../../faq/faq'
import Testimonials from '../../testimonial/testimonial'
import ContactUs from '../../contact/contact'
import Counter from '../../counter/counter'
import Team from '../../team/team'
import Partner from '../../partner/partner'
import Cta from '../../cta/cta'
import LatestBlog from '../../latest-post/latest-post'
import Footer from '../../footer/footer'
import '../../../../common/assets/css/index.css';

function Index() {
  return (
    <>
        <HealthcareStyle/>
        <Header/>
        <Banner/>
        <Categories/>
        <About/>
        <Service/>
        <Faq/>
        <Testimonials/>
        <ContactUs/>
        <Counter/>
        <Team/>
        <Partner/>
        <Cta/>
        <LatestBlog/>
        <Footer/>
    </>
  )
}

export default Index
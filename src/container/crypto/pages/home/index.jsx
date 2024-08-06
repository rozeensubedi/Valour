import React from 'react'
import IntroToUs from '../../intro/intro-to-us'
import "../../../../common/assets/css/index.css";
import CryptoGlobalStyle from '../../crypto.style';
import WhyUs from '../../why-us/why-us';
import GetStarted from '../../get-started/get-started';
import SaleCountdown from '../../sale-countdown/sale-countdown';
import OurPartners from '../../our-partners/our-partners';
import OurApp from '../../our-app/our-app';
import Events from '../../events/events';
import Banner from '../../banner/banner';
import Header from '../../header/header';
import About from '../../about/about';
import Faq from '../../faq/faq';
import Team from '../../team/team';
import Footer from '../../footer/footer';
import MarketUpdate from '../../market-update/market-update';
import Roadmap from '../../roadmap/roadmap';
import ContactUs from '../../contact-us/contact-us';
function Home() {
  return (
   <>
   <CryptoGlobalStyle/>
   <Header/>
   <Banner/>
   <About/>
   <MarketUpdate/>
   <Roadmap/>
   <OurPartners/>
   <IntroToUs/>
   <SaleCountdown/>
   <WhyUs/>
   <OurApp/>
   <GetStarted/>
   <Events/>
   <Faq/>
   <Team/>
   <ContactUs/>
   <Footer/>
   </>
  )
}

export default Home
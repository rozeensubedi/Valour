import React from 'react'
import IntroToUs from '../../intro/intro-to-us'
import "../../../../common/assets/css/index.css";
import CryptoGlobalStyle from '../../crypto.style';
import WhyUs from '../../why-us/why-us';
import GetStarted from '../../get-started/get-started';
import SaleCountdown from '../../sale-countdown/sale-countdown';
import OurPartners from '../../our-partners/our-partners';
function Home() {
  return (
   <>
   <CryptoGlobalStyle/>
   
   <IntroToUs/>
   <OurPartners/>
   <SaleCountdown/>
   <WhyUs/>
   <GetStarted/>
   </>
  )
}

export default Home
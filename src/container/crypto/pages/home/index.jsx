import React, { lazy, Suspense } from 'react';
import IntroToUs from '../../intro/intro-to-us';
import "../../../../common/assets/css/index.css";
import CryptoGlobalStyle from '../../crypto.style';
import Banner from '../../banner/banner';
import Header from '../../header/header';
import Footer from '../../footer/footer';
import {Seo} from "../../../../common/components/seo";
import data from '../../../../common/data/crypto';

// Lazy load components
const GetStarted = lazy(() => import('../../get-started/get-started'));
const SaleCountdown = lazy(() => import('../../sale-countdown/sale-countdown'));
const OurPartners = lazy(() => import('../../our-partners/our-partners'));
const OurApp = lazy(() => import('../../our-app/our-app'));
const Events = lazy(() => import('../../events/events'));
const About = lazy(() => import('../../about/about'));
const Faq = lazy(() => import('../../faq/faq'));
const Team = lazy(() => import('../../team/team'));
const MarketUpdate = lazy(() => import('../../market-update/market-update'));
const Roadmap = lazy(() => import('../../roadmap/roadmap'));
const ContactUs = lazy(() => import('../../contact-us/contact-us'));

function Home() {
  return (
    <>
      <CryptoGlobalStyle />
      <Seo/>

      <Header navList={data.navlist}/>
      <Banner />
      <Suspense fallback={<div>Loading...</div>}>
        <About />
        <MarketUpdate />
        <Roadmap />
        <IntroToUs />
        <OurPartners />
        <SaleCountdown />
        <OurApp />
        <GetStarted />
        <Team />
        <Faq />
        <ContactUs />
        <Events />
      </Suspense>
      <Footer />
    </>
  );
}

export default Home;

import React, { useEffect, Suspense, lazy } from 'react';
import HealthcareStyle from '../../healthcare.style'
import Header from '../../header/header'
import Footer from '../../footer/footer'
import '../../../../common/assets/css/index.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import {Seo} from "../../../../common/components/seo";
const Banner = lazy(() => import('../../banner/banner'));
const Categories = lazy(() => import('../../categories/categories'));
const About = lazy(() => import('../../about/about'));
const Service = lazy(() => import('../../services/services'));
const Faq = lazy(() => import('../../faq/faq'));
const Testimonials = lazy(() => import('../../testimonial/testimonial'));
const ContactUs = lazy(() => import('../../contact/contact'));
const Counter = lazy(() => import('../../counter/counter'));
const Team = lazy(() => import('../../team/team'));
const Partner = lazy(() => import('../../partner/partner'));
const Cta = lazy(() => import('../../cta/cta'));
const LatestBlog = lazy(() => import('../../latest-post/latest-post'));


function Index({pageContext}) {
  const {siteMetadata} = pageContext; 
  useEffect(() => {
    AOS.init({ duration: 2000 }); // Adjust the duration as needed
  }, []);

  return (
    <>
        <HealthcareStyle/>
        <Seo
        title={siteMetadata.title}
        description={siteMetadata.description}
        author={siteMetadata.author}
        />
        <Header/>
      <Suspense fallback={<></>}>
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
      </Suspense>
        <Footer/>
    </>
  )
}

export default Index
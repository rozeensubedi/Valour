import React, { useEffect, Suspense, lazy } from 'react';
import HealthcareStyle from '../../healthcare.style'
import Header from '../../header/header'
import Footer from '../../footer/footer'
import '../../../../common/assets/css/index.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Helmet } from 'react-helmet';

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


function Index() {
  useEffect(() => {
    AOS.init({ duration: 2000 }); // Adjust the duration as needed
  }, []);
  return (
    <>
        <HealthcareStyle/>
        <Helmet>
        <title>{"Valour"}</title>
        <meta name="description" content="Valour Description" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Valour Title" />
        <meta property="og:title" content="Valour Title" />
        <meta property="og:description" content="Valour Description" />
        <meta property="og:url" content="https://www.valour-netlify.com/" />
        <link rel="canonical" href="https://www.valour-netlify.com/" />
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='0.9em' font-size='90'>👤</text></svg>"
        />
      </Helmet>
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
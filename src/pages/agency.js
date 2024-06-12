import React, { lazy, Suspense } from 'react';
import Header from '../container/agency/header/header';
import GlobalStyle from '../container/agency/agency.style';
import Banner from '../container/agency/banner/banner';
import { data } from '../common/data/Agency/index';

// Lazy-loaded components
const About = lazy(() => import('../container/agency/about/about'));
const Featured = lazy(() => import('../container/agency/featured/featured'));
const Clients = lazy(() => import('../container/agency/partner/clients'));
const Testimonial = lazy(() => import('../container/agency/testimonial/testimonial'));
const Service = lazy(() => import('../container/agency/service/service'));
const Pricing = lazy(() => import('../container/agency/pricing/pricing'));
const Faq = lazy(() => import('../container/agency/faq/faq'));
const Team = lazy(() => import('../container/agency/team/team'));
const Contact = lazy(() => import('../container/agency/contact-us/contact'));
const Footer = lazy(() => import('../container/agency/footer/footer'));

function Agency() {
  return (
    <div id='agency-theme'>
      <GlobalStyle/>
      <Header
      icons={data.icons[0]}
      navbarItems={data.navbar}
      />
      <Banner
      headerBanner={data.headerBanner}
      />
      <Suspense fallback={<></>}>
        <About/>
        <Featured
        featureList={data.bestFeatured}
        />
        <Clients clients={data.ourClient}/>
        <Testimonial
        testimonials={data.testimonial}
        />
        <Service services = {data.ourServices}/>
        <Pricing pricingList = {data.pricing}/>
        <Faq faqs={data.faqs}/>
        <Team
        expandableImages={data.expandableImages}
        />
        <Contact/>
        <Footer
        quickLinks={data.navbar[1].navItems}
        importantLinks={data.importantLinks}
        />
      </Suspense>
    </div>
  );
}

export default Agency;

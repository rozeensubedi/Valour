import React, { Suspense } from 'react';
import HostingStyle from '../../hosting.style';
import Header from '../../header/header';
import Banner from '../../banner/banner';
import About from '../../about/about';
import Services from '../../services/services';
import RegisterNewDomain from '../../register-new-domain/register-new-domain';
import Cta from '../../cta/cta';
import TeamSection from '../../team/team';
import Pricing from '../../pricing/pricing';
import Faq from '../../faq/faq';
import SearchDomain from '../../search-domain/search-domain';
import ContactUs from '../../contact-us/contact-us';
import BlogSection from '../../blog-section/blog-section';
import Footer from '../../footer/footer';
import Testimonial from '../../testimonial/testimonial';
import '../../../../common/assets/css/index.css';

// Lazy-loaded components
const LazyTestimonial = React.lazy(() => import('../../testimonial/testimonial'));
const LazyPricing = React.lazy(() => import('../../pricing/pricing'));
const LazyFaq = React.lazy(() => import('../../faq/faq'));
const LazySearchDomain = React.lazy(() => import('../../search-domain/search-domain'));
const LazyContactUs = React.lazy(() => import('../../contact-us/contact-us'));
const LazyBlogSection = React.lazy(() => import('../../blog-section/blog-section'));

function Hosting() {
  return (
    <>
      <HostingStyle />
      <Header navItems={data.navItems} />
      <Banner bannerFeatureItems={data.bannerFeatureItems} />
      <About aboutFeatureItems={data.aboutFeatureItems} />
      <Services ourServices={data.ourServices} />
      <RegisterNewDomain
        domainListOne={data.domainListOne}
        domainListTwo={data.domainListTwo}
      />
      <Cta ctaItems={data.ctaItems} />
      <TeamSection teamList={data.teamList} />
      
      <Suspense fallback={<div>Loading...</div>}>
        <LazyTestimonial testimonialItems={data.testimonialItems} />
        <LazyPricing pricing={data.pricing} />
        <LazyFaq faq={data.faq} />
        <LazySearchDomain domainList={data.domainList} />
        <LazyContactUs />
        <LazyBlogSection blogItems={data.blogItems} />
      </Suspense>
      
      <Footer
        navItems={data.navItems}
        footerAcceptedPayments={data.footerAcceptedPayments}
      />
    </>
  );
}

export default Hosting;

import React, { Suspense } from 'react';
import HostingStyle from '../../hosting.style';
import Header from '../../header/header';
import { data } from '../../../../common/data/hosting';
import Banner from '../../banner/banner';
import '../../../../common/assets/css/index.css';
import { Seo } from '../../../../common/components/seo';
// Lazy-loaded components
const LazyAbout = React.lazy(() => import('../../about/about'));
const LazyServices = React.lazy(() => import('../../services/services'));
const LazyRegisterNewDomain = React.lazy(() => import('../../register-new-domain/register-new-domain'));
const LazyCta = React.lazy(() => import('../../cta/cta'));
const LazyTeamSection = React.lazy(() => import('../../team/team'));
const LazyTestimonial = React.lazy(() => import('../../testimonial/testimonial'));
const LazyPricing = React.lazy(() => import('../../pricing/pricing'));
const LazyFaq = React.lazy(() => import('../../faq/faq'));
const LazySearchDomain = React.lazy(() => import('../../search-domain/search-domain'));
const LazyBlogSection = React.lazy(() => import('../../blog-section/blog-section'));
const LazyContactUs = React.lazy(() => import('../../contact-us/contact-us'));
const LazyFooter = React.lazy(() => import('../../footer/footer'));

function Hosting({pageContext}) {
  const {siteMetadata} = pageContext;
  return (
    <>
      <HostingStyle />
     <Seo
      title={siteMetadata.title}
      description={siteMetadata.description}
      author={siteMetadata.author}
     />
      <Header navItems={data.navItems} />
      <Banner bannerFeatureItems={data.bannerFeatureItems} />

      <Suspense fallback={<div></div>}>
        <LazyAbout aboutFeatureItems={data.aboutFeatureItems} />
        <LazyServices ourServices={data.ourServices} />
        <LazyRegisterNewDomain
          domainListOne={data.domainListOne}
          domainListTwo={data.domainListTwo}
        />
        <LazyCta ctaItems={data.ctaItems} />
        <LazyTeamSection teamList={data.teamList} />
        <LazyTestimonial testimonialItems={data.testimonialItems} />
        <LazyPricing pricing={data.pricing} />
        <LazyFaq faq={data.faq} />
        <LazySearchDomain domainList={data.domainList} />
        <LazyContactUs />
        <LazyBlogSection blogItems={data.blogItems} />
        <LazyFooter
          navItems={data.navItems}
          footerAcceptedPayments={data.footerAcceptedPayments}
        />
      </Suspense>
    </>
  );
}

export default Hosting;

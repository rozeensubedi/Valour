import React, { Suspense } from 'react';
import HostingStyle from '../../hosting.style';
import Header from '../../header/header';
import { data } from '../../../../common/data/hosting';
import Banner from '../../banner/banner';
import '../../../../common/assets/css/index.css';
import { Helmet } from 'react-helmet';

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

function Hosting() {
  return (
    <>
      <HostingStyle />
      <Helmet>
        <title>{"Valour || Hosting"}</title>
        <meta name="description" content="Description for valour" />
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

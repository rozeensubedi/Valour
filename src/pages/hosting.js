import React from "react"
import HostingStyle from "../container/hosting/hosting.style"
import Banner from "../container/hosting/banner/banner"
import Services from "../container/hosting/services/services"
import RegisterNewDomain from "../container/hosting/register-new-domain/register-new-domain"
import Cta from "../container/hosting/cta/cta"
import TeamSection from "../container/hosting/team/team"
import SearchDomain from "../container/hosting/search-domain/search-domain"
import ContactUs from "../container/hosting/contact-us/contact-us"
import Testimonial from "../container/hosting/testimonial/testimonial"
import About from "../container/hosting/about/about"
import Faq from "../container/hosting/faq/faq"
import Pricing from "../container/hosting/pricing/pricing"
import BlogSection from "../container/hosting/blog-section/blog-section"
import Header from "../container/hosting/header/header"
import Footer from "../container/hosting/footer/footer"
import { data } from "../common/data/hosting/index.js"
import FaqPage from "../container/hosting/pages/faq-page/faq-page.jsx"
import SharedHosting from "../container/hosting/pages/hosting/shared-hosting/shared-hosting.jsx"
import Domain from "../container/hosting/pages/domain/domain.jsx"
import AboutUs from "../container/hosting/pages/about-us/about-us.jsx"
import ContactPage from "../container/hosting/pages/contact-page/contact-page.jsx"
import SupportPage from "../container/hosting/pages/support/support.jsx"
import BlogPage from "../container/hosting/pages/blog-page/blog-page.jsx"

function Hosting() {
  return (
    <div id="hosting-theme">
      {/* <HostingStyle/>
      <Header navItems={data.navItems}/>
      <Banner bannerFeatureItems={data.bannerFeatureItems}/>
      <About aboutFeatureItems={data.aboutFeatureItems}/>
      <Services
      ourServices={data.ourServices}
      />
      <RegisterNewDomain 
      domainListOne={data.domainListOne}
      domainListTwo={data.domainListTwo}
      />
      <Cta
     ctaItems={data.ctaItems} 
      />
      <TeamSection
      teamList={data.teamList}
      />
      <Testimonial
      testimonialItems={data.testimonialItems}
      />
      <Pricing
      pricing={data.pricing}
      />
      <Faq faq={data.faq}/>
      <SearchDomain domainList={data.domainList}/>
      <ContactUs/>
      <BlogSection blogItems={data.blogItems}/>
      <Footer navItems={data.navItems}
      footerAcceptedPayments={data.footerAcceptedPayments}
      
      /> */}
      <BlogPage />
    </div>
  )
}

export default Hosting

import React, {useEffect} from 'react'
import HealthcareStyle from './healthcare.style'
import Header from './header/header'
import Footer from './footer/footer'
import PageBanner from './page-banner/page-banner'
import '../../common/assets/css/index.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Seo } from '../../common/components/seo'
function HealthcareLayout({children, navItems, bannerSemiTitle, bannerTitle,bannerContent, bannerButtonText, bannerImage, bannerImageAlt, pageContext}) {
  const {siteMetadata} = pageContext;
  useEffect(() => {
    AOS.init({ duration: 2000 }); // Adjust the duration as needed
  }, []);

  return (
    <>
      <HealthcareStyle />
      <Seo
      title={siteMetadata.title}
      content={siteMetadata.content}
      author={siteMetadata.author}
      />
      <Header />
      <PageBanner 
      navItems={navItems}
      title={bannerTitle}
      bannerContent={bannerContent}

      />
      {children}
      <Footer />
    </>
  )
}

export default HealthcareLayout
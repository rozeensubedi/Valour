import React, {useEffect} from 'react'
import HealthcareStyle from './healthcare.style'
import Header from './header/header'
import Footer from './footer/footer'
import PageBanner from './page-banner/page-banner'
import '../../common/assets/css/index.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Seo } from '../../common/components/seo'
import { data } from '../../common/data/healthcare'
function HealthcareLayout({children, navItems, bannerSemiTitle, bannerTitle,bannerContent, bannerButtonText, bannerImage, bannerImageAlt, pageContext}) {
  useEffect(() => {
    AOS.init({ duration: 2000 }); // Adjust the duration as needed
  }, []);

  return (
    <>
      <HealthcareStyle />
      <Seo/>
      <Header navbar={data.navbar}/>
      <PageBanner 
      navItems={navItems}
      title={bannerTitle}
      bannerContent={bannerContent}

      />
      {children}
      <Footer navbar={data.navbar} blogs={data.blogs} socialLinks={data.socialLinks} popularServices={data.popularServices}/>
      </>
  )
}

export default HealthcareLayout
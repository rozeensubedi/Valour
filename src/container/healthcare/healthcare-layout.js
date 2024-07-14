import React, {useEffect} from 'react'
import HealthcareStyle from './healthcare.style'
import Header from './header/header'
import Footer from './footer/footer'
import PageBanner from './page-banner/page-banner'
import '../../common/assets/css/index.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Helmet } from 'react-helmet'

function HealthcareLayout({children, navItems, bannerSemiTitle, bannerTitle,bannerContent, bannerButtonText, bannerImage, bannerImageAlt}) {

  useEffect(() => {
    AOS.init({ duration: 2000 }); // Adjust the duration as needed
  }, []);

  return (
    <>
      <HealthcareStyle />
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
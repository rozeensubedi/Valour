import React from 'react'
import HealthcareStyle from './healthcare.style'
import Header from './header/header'
import Footer from './footer/footer'
import PageBanner from './page-banner/page-banner'


function HealthcareLayout({children}) {
  return (
    <>
      <HealthcareStyle />
      <Header />
      <PageBanner />
      {children}
      <Footer />
    </>
  )
}

export default HealthcareLayout
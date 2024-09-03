import React from "react"
import HealthcareLayout from "../../healthcare-layout"
import About from "../../about/about"
import Team from "../../team/team"
import Counter from "../../counter/counter"
import ContactUs from "../../contact/contact"

function AboutPage({pageContext}) {
  return (
    <HealthcareLayout
    bannerSemiTitle={'About Us'}
    bannerTitle={'About Us'}
    pageContext={pageContext}
    >
        <About/>
        <Team/>
      <ContactUs />
      <Counter/>
      </HealthcareLayout>
  )
}

export default AboutPage

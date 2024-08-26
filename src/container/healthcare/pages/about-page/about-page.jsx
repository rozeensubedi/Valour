import React from "react"
import HealthcareLayout from "../../healthcare-layout"
import About from "../../about/about"
import Team from "../../team/team"
import Counter from "../../counter/counter"
import ContactUs from "../../contact/contact"
import { data } from "../../../../common/data/healthcare"

function AboutPage({pageContext}) {
  return (
    <HealthcareLayout
    navItems={data.navItems}
    bannerSemiTitle={'About Us'}
    bannerTitle={'About Us'}
    pageContext={pageContext}
    >
        <About aboutSectionFeatures={data.aboutSectionFeatures}/>
        <Team ourDoctors={data.ourDoctors}/>
      <ContactUs />
      <Counter counterContent={data.counterContent}/>
      </HealthcareLayout>
  )
}

export default AboutPage

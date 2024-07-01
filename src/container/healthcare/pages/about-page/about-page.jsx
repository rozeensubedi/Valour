import React from "react"
import HealthcareLayout from "../../healthcare-layout"
import About from "../../about/about"
import Team from "../../team/team"
import Counter from "../../counter/counter"
import ContactUs from "../../contact/contact"
import { data } from "../../../../common/data/healthcare"

function AboutPage() {
  return (
    <HealthcareLayout
    navItems={data.navItems}
    bannerSemiTitle={'About Us'}
    bannerTitle={'About Us'}
    banner Content="Learn more about our company, our mission, and the dedicated team behind our services. We are committed to providing the best hosting solutions and support to help your business succeed."
    bannerButtonText="Contact Us"
        bannerImageAlt="About Us Page Banner Image"
    >
      <About />
      <Team />
      <ContactUs />
      <Counter />
    </HealthcareLayout>
  )
}

export default AboutPage

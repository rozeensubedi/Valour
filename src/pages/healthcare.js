import React from "react"
import HealthcareStyle from "../container/healthcare/healthcare.style"
import Banner from "../container/healthcare/banner/banner"
import Faq from "../container/healthcare/faq/faq"
import Testimonials from "../container/healthcare/testimonial/testimonial"

function HealthCare() {
  return (
    <div id="healthcare">
      <HealthcareStyle />
      <Banner />
      <Faq/>
      <Testimonials/>
    </div>
  )
}

export default HealthCare

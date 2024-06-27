import React from "react"
import HealthcareStyle from "../container/healthcare/healthcare.style"
import Banner from "../container/healthcare/banner/banner"
import Faq from "../container/healthcare/faq/faq"
import Testimonials from "../container/healthcare/testimonial/testimonial"
import About from "../container/healthcare/about/about"
import Categories from "../container/healthcare/categories/categories"
import Service from "../container/healthcare/services/services"
import ContactUs from "../container/healthcare/contact/contact"
import Counter from "../container/healthcare/counter/counter"
import Footer from "../container/healthcare/footer/footer"

function HealthCare() {
  return (
    <div id="healthcare">
      <HealthcareStyle />
      <Banner />
      <Counter />
      <Categories />
      <About />
      <Service />
      <Faq />
      <Testimonials />
      <ContactUs />
      <Footer />
    </div>
  )
}

export default HealthCare

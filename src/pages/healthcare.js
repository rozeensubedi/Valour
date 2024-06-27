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
import Team from "../container/healthcare/team/team"
import Partner from "../container/healthcare/partner/partner"
import Cta from "../container/healthcare/cta/cta"
import LatestBlog from "../container/healthcare/latest-post/latest-post"
import Footer from "../container/healthcare/footer/footer"

function HealthCare() {
  return (
    <div id="healthcare">
      <HealthcareStyle />
      <Banner />
      <Categories/>
      <About/>
      <Service/>
      <Faq/>
      <Testimonials/>
      <ContactUs/>
      <Counter/>
      <Team/>
      <Partner/>
      <Cta/>
      <LatestBlog/>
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

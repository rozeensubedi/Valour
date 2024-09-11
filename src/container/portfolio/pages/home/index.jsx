import React from "react"
import Service from "../../service/service"
import "../../../../common/assets/css/index.css"
import PortfolioStyle from "../../portfolio.style"
import AboutMe from "../../about-me/about-me"
import RecentWork from "../../recent-works/recent-work"
import Testimonials from "../../testimonial/testimonial"
import ContactUs from "../../contact-us/contact-us"
import Blog from "../../blog/blog"
import MySkills from "../../my-skills/my-skills"
import Experience from "../../experience/experience"
import Banner from "../../banner/banner"
import Footer from "../../footer/footer"
import Header from "../../header/header"
import Counter from "../../counter/counter"
import Pricing from "../../pricing/pricing"
import Highlights from "../../highlights/highlights"
function Index() {
  return (
    <>
      <PortfolioStyle />
      <Highlights />
      <Header />
      <Banner />
      <Counter />
      <Service />
      <AboutMe />
      <MySkills />
      <Experience />
      <Testimonials />
      <RecentWork />
      <ContactUs />
      <Blog />
      <Pricing />
      <Footer />
    </>
  )
}

export default Index

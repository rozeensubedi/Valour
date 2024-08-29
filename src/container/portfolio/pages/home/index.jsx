import React from "react"
import Service from "../../service/service"
import "../../../../common/assets/css/index.css"
import PortfolioStyle from "../../portfolio.style"
import AboutMe from "../../about-me/about-me"
import RecentWork from "../../recent-works/recent-work"
import Testimonials from "../../testimonial/testimonial"
import ContactUs from "../../contact-us/contact-us"
import Newsletter from "../../newsletter/newsletter"
import Blog from "../../blog/blog"
import MySkills from "../../my-skills/my-skills"
import WorkAndEducation from "../../work-and-education/work-and-education"
import Banner from "../../banner/banner"
import Footer from "../../footer/footer"
function Index() {
  return (
    <>
    <PortfolioStyle/>
      <Banner/>
      <Service />
      <AboutMe/>
      <MySkills/>
      <WorkAndEducation/>
      <RecentWork/>
      <Testimonials/>
      <Blog/>
      <ContactUs/>
      <Newsletter/>
      <Footer/>
    </>
  )
}

export default Index

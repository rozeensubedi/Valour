import React from "react"
import AboutImgOne from "../../../common/assets/images/healthcare/about/about-one.webp"
import AboutImgTwo from "../../../common/assets/images/healthcare/about/about-two.webp"
import AboutImgThree from "../../../common/assets/images/healthcare/about/about-three.webp"
import AboutStyle from "./about.style"
import { data } from "../../../common/data/healthcare"
import { Link } from "gatsby"

function About() {
  const { aboutSectionFeatures } = data

  return (
    <AboutStyle>
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-30" data-aos="fade-right">
              <div className="about-left-content">
                <div className="about-image-one">
                  <img src={AboutImgOne} alt="About"/>
                  <img src={AboutImgTwo} alt="About"/>
                </div>
                <div className="about-image-two">
                  <img src={AboutImgThree} alt="About" />
                </div>
              </div>
            </div>
            <div className="column column-6 column-sm-12" data-aos="fade-left">
              <div className="about-right-content">
                <div className="sub-title">About us</div>
                <h2 className="site-title site-title-big">
                  Welcome to Medwell Hospital & Healthcare
                </h2>
                <p>
                  Donec pulvinar tellus egetmagna aliquet ultricies. nec
                  eleifend sem convallis vitae soluta nobis est eligendi optio
                  cumque nihio ruo minus id quod maxime placeat facere.
                </p>
                <div className="about-section-feature">
                  <ul>
                    {aboutSectionFeatures.map(({ icon, item }, index) => {
                      return (
                        <li key={`aboutSectionFeatures${index}`}>
                          {icon}
                          {item}
                        </li>
                      )
                    })}
                  </ul>
                </div>

                <Link className="button" to="/about">Read More</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AboutStyle>
  )
}

export default About

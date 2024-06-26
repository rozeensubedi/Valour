import React from "react"
import AboutImgOne from "../../../common/assets/images/healthcare/about/about-one.jpg"
import AboutImgTwo from "../../../common/assets/images/healthcare/about/about-two.jpg"
import AboutImgThree from "../../../common/assets/images/healthcare/about/about-three.jpg"
import AboutStyle from "./about.style"
import { BiSolidCheckCircle } from "react-icons/bi"

function About() {
  return (
    <AboutStyle>
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6">
              <div className="about-left-content">
                <div className="about-image-one">
                  <img src={AboutImgOne}></img>
                  <img src={AboutImgTwo}></img>
                </div>
                <div className="about-image-two">
                  <img src={AboutImgThree} alt="About Image"></img>
                </div>
              </div>
            </div>
            <div className="column column-6">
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
                    <li>
                      <BiSolidCheckCircle />
                      Monthly Checkups
                    </li>
                    <li>
                      <BiSolidCheckCircle />
                      Cosmetic Filling
                    </li>
                    <li>
                      <BiSolidCheckCircle />
                      Caring Medical Team
                    </li>
                    <li>
                      <BiSolidCheckCircle />
                      Dental X-Ray
                    </li>
                    <li>
                      <BiSolidCheckCircle />
                      Proactive and Fast Results
                    </li>
                    <li>
                      <BiSolidCheckCircle />
                      Complete Crown
                    </li>
                  </ul>
                </div>

                <button>Read More</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AboutStyle>
  )
}

export default About

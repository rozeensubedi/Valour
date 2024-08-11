import React from 'react'
import AboutStyle from './about.style'
import AboutImgOne from "../../../common/assets/images/charity/about/about-image-one.webp"
import AboutImgTwo from "../../../common/assets/images/charity/about/about-image-two.webp"
import { GiReceiveMoney } from "react-icons/gi"
import { FaHandHoldingHeart } from "react-icons/fa6"


function About() {
  return (
    <AboutStyle>
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12">
              <div className="about-image-one">
                <img src={AboutImgOne} alt="About section image" />
              </div>
              <div className="about-image-two">
                <img src={AboutImgTwo} alt="About section image" />
              </div>
            </div>

            <div className="column column-6 column-sm-12">
              <span className="sub-title">About us</span>
              <h2 className="site-title site-title-big">
                We Believe This Lifes About Give For Poor People.
              </h2>
              <p>
                Poor address a range of simply application and infrastructure
                this of passages of available, but the majority have suffered
                poor alteration in some form.
              </p>
              <div className="about-featured-detail">
                <ul>
                  <li>
                    <span className='featured-icons'><GiReceiveMoney size={30}/></span>
                    <span className="featured-title">Treatment Help</span>
                  </li>
                  <li>
                    <span className='featured-icons'><FaHandHoldingHeart size={30}/></span>
                    <span className="featured-title">Treatment Help</span>
                  </li>
                  <li>
                    <span className='featured-icons'><FaHandHoldingHeart size={30}/></span>
                    <span className="featured-title">Treatment Help</span>
                  </li>
                  <li>
                    <span className='featured-icons'><FaHandHoldingHeart size={30}/></span>
                    <span className="featured-title">Treatment Help</span>
                  </li>
                </ul>
              </div>
              <a href="site-button">About More</a>
            </div>
          </div>
        </div>
      </div>
    </AboutStyle>
  )
}

export default About
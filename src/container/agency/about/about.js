import React, { memo } from 'react'
import aboutImageOne from "../../../common/assets/images/agency/about-us/about-image-one.jpg"
import aboutImageTwo from "../../../common/assets/images/agency/about-us/about-image-two.jpg"
import { AboutStyle } from "./about.style"

const About = memo(() => {
  return (
    <section id='about' className="site-section site-about-section">
      <AboutStyle>
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-50">
              <span className='sub-title'>What is our story</span>
              <h2 className="site-title site-title-large mb-20">Meet Dash & Andri</h2>
              <p className='mb-20'>
                Our core members created this place for Designers, Developers,
                Product Owners, Marketing Managers, Startupers, Freelancers and
                really for everyone who appreciates fine designs and
                well-crafted sites. We want to inspire and support you in the
                process of creating your own unique website projects.
              </p>
              <button type='button'>Read Our Story</button>
            </div>

            <div className="column column-6 column-sm-12">
              <div className='about-section-image'>
              <div className='about-image about-image-one'>
              <img src={aboutImageOne} alt='About us - team working' loading='lazy'></img>
              </div>
              <div className='about-image about-image-two'>
              <img src={aboutImageTwo} alt='About us - creative process' loading='lazy'></img>
              </div>
              </div>
            </div>
          </div>
        </div>
      </AboutStyle>
    </section>
  )
})

export default About
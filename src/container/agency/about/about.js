import React from 'react'
import aboutImage from "../../../common/assets/images/image.png"

function About() {
  return (
    <div className="site-section site-about-section">
      <div className="wrapper">
        <div className="column-row">
          <div className="column column-6">
            <span>What is our story</span>
            <h2 className="site-title site-title-large">Meet Dash & Andri</h2>
            <p>
              Our core members created this place for Designers, Developers,
              Product Owners, Marketing Managers, Startupers, Freelancers and
              really for everyone who appreciates fine designs and well-crafted
              sites. We want to inspire and support you in the process of
              creating your own unique website projects.
            </p>
            <button>Read Our Story</button>
          </div>

          <div className="column column-6">
            <img src={aboutImage}></img>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
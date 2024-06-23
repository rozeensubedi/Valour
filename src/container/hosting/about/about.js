import React from "react"
import aboutImgOne from "../../../common/assets/images/hosting/about/about-image-one.jpg"
import aboutImgTwo from "../../../common/assets/images/hosting/about/about-image-two.jpg"
import aboutImgThree from "../../../common/assets/images/hosting/about/guarantee-icon.png"
import aboutImgFour from "../../../common/assets/images/hosting/about/service-icon.png"
import aboutImgFive from "../../../common/assets/images/hosting/about/support-icon.png"
import AboutStyle from "./about.style"
import AboutFeatureItem from "./about-feature-item"

function About({aboutFeatureItems}) {
  return (
    <AboutStyle>
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-md-12 column-sm-12">
              <div className="about-left-content">
                <div className="about-image about-image-one">
                  <img src={aboutImgOne} alt="About Section Image"></img>
                </div>
                <div className="about-image about-image-two">
                  <img src={aboutImgTwo} alt="About Section Image"></img>
                </div>
              </div>
            </div>
            <div className="column column-6 column-md-12 column-sm-12">
              <div className="about-right-content">
                <span className="sub-title">ABOUT US OUR COMPANY</span>
                <h3 className="site-title site-title-big">
                  We Want to Give You The Best Service
                </h3>
                <p>
                  We are 100+ professional software engineers with more than 10
                  years of experience in delivering superior products Believe it
                  because you've seen it. Here are real numbers
                </p>
                <div className="about-feature-list">
                  {aboutFeatureItems.map(({image, imageAlt, infoContent, infoTitle}, index)=>{
                   return  <AboutFeatureItem
                   key={`aboutFeatureItems${index}`}
                   itemClass="about-feature-details"
                   iconWrapperClass="featured-icons"
                   iconImage={image}
                   imageAlt={imageAlt}
                   infoWrapperClass="featured-info"
                   infoTitleClass="site-title site-title-small"
                   infoTitle={infoTitle}
                   infoContent={infoContent}
                 />
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AboutStyle>
  )
}

export default About

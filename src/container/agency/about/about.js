import React, {memo} from "react"
import aboutImageOne from "../../../common/assets/images/agency/about-us/about-image-one.webp"
import aboutImageTwo from "../../../common/assets/images/agency/about-us/about-image-two.webp"
import {AboutStyle} from "./about.style"
import {Link} from "gatsby"
const About = memo(() => {
    return (
        <AboutStyle>
            <div id="about" className="site-section site-about-section">
                <div className="wrapper">
                    <div className="column-row">
                        <div className="column column-6 column-md-12 column-sm-12 mb-md-40 mb-sm-40">
                            <header className="section-header">
                                <span className="sub-title">What is our story</span>
                                <h2 className="site-title site-title-large">
                                    Crafting Digital Excellence
                                </h2>
                                <div className="section-subtitle">
                                    We transform ideas into impactful digital experiences.
                                </div>
                            </header>

                            <Link to="/" className="button button-big button-outline button-rounded-big">
                                Discover More
                            </Link>
                        </div>
                        <div className="column column-6 column-md-12 column-sm-12">
                            <div className="about-section-image">
                                <div className="about-image about-image-one">
                                    <img
                                        src={aboutImageOne}
                                        alt="about-us-img"
                                        loading="lazy"
                                    ></img>
                                </div>
                                <div className="about-image about-image-two">
                                    <img
                                        src={aboutImageTwo}
                                        alt="about-us-img"
                                        loading="lazy"
                                    ></img>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AboutStyle>
    )
})
export default About

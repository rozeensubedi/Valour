import React from "react"
import AboutStyle from "./about.style"
import AboutImgOne from "../../../common/assets/images/hotel/about/about-image-one.webp"
import AboutImgTwo from "../../../common/assets/images/hotel/about/about-image-two.webp"

function About() {
  return (
    <AboutStyle>
      <div className="site-section site-about-section">
        <div className="wrapper-fluid">
          <div className="column-row">
            <div className="column column-3">
              <img src={AboutImgOne} alt="About section image" />
            </div>
            <div className="column column-6">
              <h2 className="site-title site-title-big">
                YOUR COMFORTIS OUR PRIORITY
              </h2>
              <p>
                Tempora netus usus te vel eventus nec-clari ullo te dui minori
                te vel fretus. Iure continue dynamicus colubros d delenit
                propria, lacus modi vel mirum louor. Rem labore praesentes et
                Eiusdem Mirum Arcu te se aequitate sem. Gaudere lorem vero ut
                aut viverra nam-nulla iste ut qui noctis id hic victum. Iure
                abiuravi parabolas gestarum.
              </p>
            </div>
            <div className="column column-3">
              <img src={AboutImgTwo} alt="About section image" />
            </div>
          </div>
        </div>
      </div>
    </AboutStyle>
  )
}

export default About

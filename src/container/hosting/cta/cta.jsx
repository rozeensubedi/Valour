import React from 'react'
import { CtaStyle } from './cta.style'
import ctaImg from "../../../common/assets/images/hosting/cta/cta-image.png"
import ctaImgTwo from "../../../common/assets/images/hosting/cta/cta-image-two.png"

function Cta() {
  return (
    <CtaStyle>
      <div className="site-section site-cta-section">
        <h2 className="site-title site-title-big text-center">
          We don't compromise with the best <br></br>Hosting Solution
        </h2>
        <div className="cta-section-content">
          <div className="wrapper">
            <div className="column-row">
              <div className="column column-6">
                <div className="cta-section-info">
                  <div className="cta-image">
                    <img src={ctaImg} alt="CTA image"></img>
                  </div>
                  <div className="cta-details">
                    <h3 className="site-title site-title-small">
                      Days money back guarantee
                    </h3>
                    <p>
                      Share processes an data secure lona need to know basis
                      without the need.
                    </p>
                    <div className="cta-button">
                      <button>Know More</button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="column column-6">
                <div className="cta-section-info">
                  <div className="cta-image">
                    <img src={ctaImgTwo} alt="CTA image"></img>
                  </div>
                  <div className="cta-details">
                    <h3 className="site-title site-title-small">
                      Build and protect your brand
                    </h3>
                    <p>
                      Share processes an data secure lona need to know basis
                      without the need.
                    </p>
                    <div className="cta-button">
                      <button>Know More</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CtaStyle>
  )
}

export default Cta
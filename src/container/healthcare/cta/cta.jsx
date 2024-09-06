import React from "react"
import CtaStyle from "./cta.style"

function Cta() {
  return (
    <CtaStyle>
      <div className="site-section site-cta-section">
        <div className="wrapper">
          <div className="cta-section-content">
            <div className="column-row">
              <div
                className="column column-7 column-sm-12"
                data-aos="zoom-in-right"
              >
                <header className="section-header">
                  <h2 className="site-title site-title-big">
                    Subscribe to the updates!
                  </h2>
                  <div className="section-subtitle">
                    Sign up to our newsletter and be the first to know about the
                    latest news, special offers, events, and discounts.
                  </div>
                </header>
              </div>
              <div
                className="column column-5 column-sm-12"
                data-aos="zoom-in-left"
              >
                <form action="">
                  <input
                    type="email"
                    name="email"
                    placeholder="Your email address"
                  />
                  <button>Subscribe</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CtaStyle>
  )
}

export default Cta

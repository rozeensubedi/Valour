import React from "react"
import CtaStyle from "./cta.style"

import CtaImgOne from "../../../common/assets/images/hotel/cta/cta-image-one.webp"

function Cta({ paymentOptions }) {
  return (
    <CtaStyle aria-labelledby="cta-heading">
      <div className="site-section site-cta-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-50">
              <header className="section-header">
              <span className="sub-title"> Conveniently Located </span>
              <h2 className="site-title site-title-big">
              Prime City Location
              </h2>
              <div className="section-subtitle">
              Our hotel is strategically situated near major bus stations, making it easy to explore the city. Enjoy seamless access to local attractions, shopping, and dining, all just a short walk or ride away. Experience the best the city has to offer from the perfect starting point.

              </div>
              </header>
              <div className="payment-option-info">
                <span className="sub-title">Payment Options</span>
                <ul aria-label="Available payment options">
                  {paymentOptions && paymentOptions.map((paymentOption, index) => {
                    return (
                      <li key={`paymentoption-${index}`}>
                        {paymentOption}
                      </li>
                    )
                  })}

                 
                </ul>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="discount-option-info">
                <span aria-hidden="true">up to</span>
                <h3 className="site-title site-title-big">50%</h3>
                <span aria-hidden="true">on selected rooms</span>
              </div>
              <div className="cta-section-image">
                <img src={CtaImgOne} alt="Cta section" loading="lazy"/>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CtaStyle>
  )
}

export default Cta

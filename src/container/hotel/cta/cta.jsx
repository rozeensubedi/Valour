import React from "react"
import CtaStyle from "./cta.style"

import InputPlaceholderSquare from "../../../common/assets/images/placeholder-square.webp"
import { graphql, useStaticQuery } from "gatsby"
import { socialIcons } from "../../../common/data/social-icons"

function Cta() {
  const data = useStaticQuery(graphql`
    query hotelCTA {
      allHotelJson {
        edges {
          node {
            hotelPaymentOptions {
              name
              text
            }
          }
        }
      }
    }
  `)

  const { hotelPaymentOptions } = data.allHotelJson.edges[0].node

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
                  Our hotel is strategically situated near major bus stations,
                  making it easy to explore the city. Enjoy seamless access to
                  local attractions, shopping, and dining, all just a short walk
                  or ride away. Experience the best the city has to offer from
                  the perfect starting point.
                </div>
              </header>
              <div className="payment-option-info">
                <span className="sub-title">Payment Options</span>
                <ul aria-label="Available payment options">
                  {hotelPaymentOptions &&
                    hotelPaymentOptions.map(({ name, text }, index) => {
                      const Icon = socialIcons[text]
                      return (
                        <li key={`paymentoption-${name}-${index}`}>
                          {Icon && <Icon />}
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
                <img
                  src={InputPlaceholderSquare}
                  alt="Cta section"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </CtaStyle>
  )
}

export default Cta

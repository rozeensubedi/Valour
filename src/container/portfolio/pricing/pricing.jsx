import React from 'react'
import PricingStyle from './pricing.style'
import { Link } from 'gatsby'
import { MdArrowOutward } from "react-icons/md"

function Pricing() {
  return (
    <PricingStyle>
      <div className="site-section site-pricing-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-8 column-sm-12 mb-sm-30">
              <header className="section-header">
                <span className="sub-title">Pricing</span>
                <h2 className="site-title site-title-big">
                  Stay chill and pick your plan
                </h2>
              </header>
            </div>
            <div className="column column-4 column-sm-12 mb-sm-30">
              <Link to="/" className="button button-big button-rounded-small">
                Contact for Custom Project
                <span>
                  <MdArrowOutward size={18} />
                </span>
              </Link>
            </div>
          </div>
          <div className="column-row">
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="pricing-section-content">
                <div className="pricing-top-content">
                  <span className="pricing-subtitle">Basic</span>
                  <span className="pricing-number">$48/h</span>
                </div>
                <div className="pricing-bottom-content">
                  <div className="pricing-content-title">
                    <h3 className="site-title site-title-medium">20 hrs</h3>
                    <span className="pricing-subtitle">10 hours per week</span>
                  </div>
                  <span className="pricing-arrow-icon">
                    <MdArrowOutward size={30} />
                  </span>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="pricing-section-content">
                <div className="pricing-top-content">
                  <span className="pricing-subtitle">Premium</span>
                  <span className="pricing-number">$60/h</span>
                </div>
                <div className="pricing-bottom-content">
                  <div className="pricing-content-title">
                    <h3 className="site-title site-title-medium">30 hrs</h3>
                    <span className="pricing-subtitle">15 hours per week</span>
                  </div>
                  <span className="pricing-arrow-icon">
                    <MdArrowOutward size={30} />
                  </span>
                </div>
              </div>
            </div>
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-30">
              <div className="pricing-section-content">
                <div className="pricing-top-content">
                  <span className="pricing-subtitle">Platinum</span>
                  <span className="pricing-number">$60/h</span>
                </div>
                <div className="pricing-bottom-content">
                  <div className="pricing-content-title">
                    <h3 className="site-title site-title-medium">20 hrs</h3>
                    <span className="pricing-subtitle">80 hours per week</span>
                  </div>
                  <span className="pricing-arrow-icon">
                    <MdArrowOutward size={30} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PricingStyle>
  )
}

export default Pricing
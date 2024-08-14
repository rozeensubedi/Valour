import React from 'react'
import { FaCheck } from "react-icons/fa6"
function SaleCountdownSectionTwo() {
  return (
    <div className="column column-6 column-sm-12">
    <div className="countdown-right-content">
      <h2 className="site-title site-title-big mb-20">
        Token Sale Countdown
      </h2>
      <p className="mb-30">
        Token Sale Countdowns serve as powerful marketing tools in the
        cryptocurrency industry, driving interest, engagement, and
        investment in new projects.
      </p>
      <ul className="column-row token-feature-list">
        <li className="column column-6 column-xs-12">
          <span className="tick-icons">
            <FaCheck size={15} color="#fff" />
          </span>
          <span>Investment Opportunity</span>
        </li>
        <li className="column column-6 column-xs-12">
          <span className="tick-icons">
            <FaCheck size={15} color="#fff" />
          </span>
          <span>Investment Opportunity</span>
        </li>
        <li className="column column-6 column-xs-12">
          <span className="tick-icons">
            <FaCheck size={15} color="#fff" />
          </span>
          <span>Investment Opportunity</span>
        </li>
        <li className="column column-6 column-xs-12">
          <span className="tick-icons">
            <FaCheck size={15} color="#fff" />
          </span>
          <span>Investment Opportunity</span>
        </li>
        <li className="column column-6 column-xs-12">
          <span className="tick-icons">
            <FaCheck size={15} color="#fff" />
          </span>
          <span>Investment Opportunity</span>
        </li>
        <li className="column column-6 column-xs-12">
          <span className="tick-icons">
            <FaCheck size={15} color="#fff" />
          </span>
          <span>Investment Opportunity</span>
        </li>
      </ul>
      <p className="mb-20">Sign up, trade, and earn up to 100 USDT</p>
      <form className="input-button-wrapper" aria-label="Register for Token Sale">
        <input
          type="email"
          name="email"
          id="email"
          placeholder="Enter your email"
          required
            aria-label="Email address"
        />
        <input
          type="submit"
          value="Register Now"
          className="button"
          aria-label="Register"

        />
      </form>
    </div>
  </div>
  )
}

export default SaleCountdownSectionTwo
import React from "react"
import { FaCheck } from "react-icons/fa6"
function SaleCountdownSectionTwo({ tokenSaleList }) {
  return (
    <div className="column column-6 column-sm-12">
      <header className="section-header">
        <h2 className="site-title site-title-big">Token Sale Countdown</h2>
        <div className="section-subtitle">
        A Token Sale Countdown creates excitement and urgency, boosting interest and engagement while driving investment in upcoming cryptocurrency projects.

        </div>
      </header>
      <ul className="token-feature-list">
        {tokenSaleList &&
          tokenSaleList.map((item, index) => {
            return (
              <li key={`${item}-${index}`}>
                <span className="tick-icons">
                  <FaCheck size={20} color="var(--site-alt-text-color)" />
                </span>
                <span>{item}</span>
              </li>
            )
          })}
      </ul>
      <p className="mb-20">Sign up now, start trading, and earn up to 100 USDT!</p>
      <form
        className="input-button-wrapper"
        aria-label="Register for Token Sale"
      >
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
          className="button button-rounded-small"
          aria-label="Register"
        />
      </form>
    </div>
  )
}

export default SaleCountdownSectionTwo

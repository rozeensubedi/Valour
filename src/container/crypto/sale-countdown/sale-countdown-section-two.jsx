import React from "react"
import { FaCheck } from "react-icons/fa6"
function SaleCountdownSectionTwo({ tokenSaleList }) {
  return (
    <div className="column column-6 column-sm-12">
      <header className="section-header">
        <h2 className="site-title site-title-big">Token Sale Countdown</h2>
        <div className="section-subtitle">
          Token Sale Countdowns serve as powerful marketing tools in the
          cryptocurrency industry, driving interest, engagement, and investment
          in new projects.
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
      <p className="mb-20">Sign up, trade, and earn up to 100 USDT</p>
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

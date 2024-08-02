import React from "react"
import SaleCountdownStyle from "./sale-countdown.style"
import { Link } from "gatsby"

function SaleCountdown() {
  return (
    <SaleCountdownStyle>
      <div className="site-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6">
              <div className="countdown-wrapper">
                <h4 className="site-title site-title-medium">
                  Pre Token Sale Ends in
                </h4>
                <div className="countdown-timer">
                  <div className="timer-day">
                   <div className="number">151</div>
                  </div>{" "}
                
                
                
                </div>
                <p>Buy tokens now and reap the benefits of the crypto</p>
                <div className="icon-wrapper"></div>
                <p className="price-to-usd">
                  Price 1(DDT) = $0.000139 per (USD)
                </p>
                <div className="progress-bar">
                  <div className="total-and-targeted">
                    <p>Total Raise: 25,555 USD (26%)</p>
                    <p>Targeted Raise: 100,000 USD</p>
                  </div>
                </div>
                <Link to="/">Buy Token</Link>
              </div>
            </div>
            <div className="column column-6">
              <h3 className="site-title site-title-big">
                Token Sale Countdown
              </h3>
              <p>
                Token Sale Countdowns serve as powerful marketing tools in the
                cryptocurrency industry, driving interest, engagement, and
                investment in new projects.
              </p>
              <ul className="column-row token-feature-list">
                <li className="column column-6">Investment Opportunity</li>
                <li className="column column-6">Investment Opportunity</li>
                <li className="column column-6">Investment Opportunity</li>
                <li className="column column-6">Investment Opportunity</li>
                <li className="column column-6">Investment Opportunity</li>
                <li className="column column-6">Investment Opportunity</li>
              </ul>
              <p>Sign up, trade, and earn up to 100 USDT</p>
              <div className="input-button-wrapper"></div>
            </div>
          </div>
        </div>
      </div>
    </SaleCountdownStyle>
  )
}

export default SaleCountdown

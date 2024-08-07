import React from "react"
import SaleCountdownStyle from "./sale-countdown.style"
import { Link } from "gatsby"
import { FaCheck } from "react-icons/fa6";

function SaleCountdown() {
  return (
    <SaleCountdownStyle>
      <div className="site-section token-countdown-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-md-12 column-sm-12">
              <div className="countdown-left-content">
                <h3 className="site-title site-title-medium mb-10">
                  Pre Token Sale Ends in
                </h3>
                <div className="countdown-timer mb-10">
                  <div className="timer-day">
                    <div className="number-area">
                      <span className="number">151</span>{" "}
                      <span className="time">d</span>
                    </div>
                    <span className="divider">:</span>
                  </div>
                  <div className="timer-day">
                    <div className="number-area">
                      <span className="number">12</span>{" "}
                      <span className="time">h</span>
                    </div>
                    <span className="divider">:</span>
                  </div>
                  <div className="timer-day">
                    <div className="number-area">
                      <span className="number">18</span>{" "}
                      <span className="time">m</span>
                    </div>
                    <span className="divider">:</span>
                  </div>
                  <div className="timer-day">
                    <div className="number-area">
                      <span className="number">0</span>{" "}
                      <span className="time">s</span>
                    </div>
                  </div>
                </div>
                <p className="mb-30">
                  Buy tokens now and reap the benefits of the crypto
                </p>
                <h3 className="site-title site-title-small mb-20">Valour</h3>
                <p className="mb-30">Price 1(DDT) = $0.000139 per (USD)</p>
                <div className="progress-bar-area">
                  <div className="total-and-targeted">
                    <p>Total Raise: 25,555 USD (26%)</p>
                    <p>Targeted Raise: 100,000 USD</p>
                  </div>
                  <div className="progress-bar mb-30">
                    <div className="active-progress-bar"></div>
                  </div>
                </div>
                <Link className="site-button" to="/">
                  Buy Token
                </Link>
              </div>
            </div>
            <div className="column column-6 column-md-12 column-sm-12">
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
                  <li className="column column-6 column-sm-12">
                    <span className="tick-icons">
                      <FaCheck size={15} color="#fff" />
                    </span>
                    <span>Investment Opportunity</span>
                  </li>
                  <li className="column column-6 column-sm-12">
                    <span className="tick-icons">
                      <FaCheck size={15} color="#fff" />
                    </span>
                    <span>Investment Opportunity</span>
                  </li>
                  <li className="column column-6 column-sm-12">
                    <span className="tick-icons">
                      <FaCheck size={15} color="#fff" />
                    </span>
                    <span>Investment Opportunity</span>
                  </li>
                  <li className="column column-6 column-sm-12">
                    <span className="tick-icons">
                      <FaCheck size={15} color="#fff" />
                    </span>
                    <span>Investment Opportunity</span>
                  </li>
                  <li className="column column-6 column-sm-12">
                    <span className="tick-icons">
                      <FaCheck size={15} color="#fff" />
                    </span>
                    <span>Investment Opportunity</span>
                  </li>
                  <li className="column column-6 column-sm-12">
                    <span className="tick-icons">
                      <FaCheck size={15} color="#fff" />
                    </span>
                    <span>Investment Opportunity</span>
                  </li>
                </ul>
                <p className="mb-20">Sign up, trade, and earn up to 100 USDT</p>
                <form className="input-button-wrapper">
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Enter your email"
                  />
                  <input
                    type="submit"
                    value="Register Now"
                    className="button"
                  />
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SaleCountdownStyle>
  )
}

export default SaleCountdown

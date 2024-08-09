import React from "react"
import DonateNowStyle from "./donate-now.style"

function DonateNow() {
  return (
    <DonateNowStyle>
      <div className="site-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6">
              <div className="start-donation-content">
                <div className="semi-title">
                  <span>Donate Now</span>
                </div>
                <h3>Give a helping hand for a needy people.</h3>
                <p>
                  lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Have you done google research which
                  works all the time.
                </p>
                <div className="contact-info">
                  Have any question about donation? Call us now: 666 888 0000
                </div>
              </div>
            </div>
            <div className="column column-6">
              <div className="start-donation-form-relative">
                <div className="start-donation-form">
                  <div className="form-header">
                    <h4>Start donating now</h4>
                  </div>
                  <p>
                    {" "}
                    Lorem ipsum dolor sit amet, conse ctetur adipisicing elit
                    sed do eiusm od tempor ut labore.{" "}
                  </p>
                  <form>
                    <div className="form-group">
                        <input type="text" name="name" id="name" placeholder="Your Name"/>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DonateNowStyle>
  )
}

export default DonateNow

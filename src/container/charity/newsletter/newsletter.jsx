import React from "react"
import NewsletterStyle from "./newsletter.style"
import InputImageLandscape from "../../../../src/common/assets/images/placeholder-landscape.webp"

function Newsletter() {
  const handleSubmit = event => {
    event.preventDefault()
  }

  return (
    <NewsletterStyle>
      <div className="site-section site-newsletter-section">
        <div className="wrapper-fluid">
          <div className="column-row column-row-collapse">
            <div className="column column-6 column-xs-12">
              <div className="newsletter-content-image">
                <img src={InputImageLandscape} alt="Newsletter Signup" />
              </div>
            </div>
            <div className="column column-6 column-xs-12">
              <div className="newsletter-content-right">
                <header className="section-header">
                  <h2 className="site-title site-title-large">Newsletter</h2>
                  <div className="section-subtitle">
                    Stay Informed and Inspired – Join Our Newsletter to See How
                    Your Support Changes Lives!
                  </div>
                </header>
                <form onSubmit={handleSubmit}>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Enter your email"
                    required
                  />
                  <input type="submit" className="button" value="Subscribe" />
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </NewsletterStyle>
  )
}

export default Newsletter

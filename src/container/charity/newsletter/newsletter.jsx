import React from "react"
import NewsletterStyle from "./newsletter.style"
import NewsletterImage from "../../../common/assets/images/charity/newsletter/newsletter.jpg"

function Newsletter() {
  return (
    <NewsletterStyle>
      <div className="site-section">
      <div className="wrapper-fluid">
        <div className="newsletter-wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12">
              <img src={NewsletterImage} alt="newsletter" />
            </div>
            <div className="column column-6 column-sm-12">
              <div className="newsletter-content-wrapper">
                <div className="content-wrapper">
                <h3 className="site-title site-title-big">Newsletter</h3>
                <p>
                  Sign up for our monthly newsletter to get the latest news,
                  volunteer opportunities.
                </p>
                <form>
                  <input type="email" name="email" id="email" placeholder="Enter your email"/>
                  <input type="submit" className="button" value="Subscribe" />
                </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </NewsletterStyle>
  )
}

export default Newsletter

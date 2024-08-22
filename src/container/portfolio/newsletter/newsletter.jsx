import React from "react"
import NewsletterStyle from "./newsletter.style"

function Newsletter() {
  return (
    <NewsletterStyle>
      <div className="site-section">
        <div className="wrapper">
          <div className="newsletter-wrapper">
            <h3 className="site-title site-title-big">
              Subscribe to Our <span>Newsletter</span>
            </h3>
            <p>
              Join now and never miss out on our stuff again. Because you are
              worth it.
            </p>
            <div className="email-wrapper">
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Your email address"
              />
              <input className="button button-medium button-rounded-medium" type="submit" value="Subscribe" />
            </div>
          </div>
        </div>
      </div>
    </NewsletterStyle>
  )
}

export default Newsletter

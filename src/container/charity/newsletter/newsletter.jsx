import React from "react"
import NewsletterStyle from "./newsletter.style"
import NewsletterImage from "../../../common/assets/images/charity/newsletter/newsletter.jpg"

function Newsletter() {

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <NewsletterStyle>
      <div className="site-section site-newsletter-section">
        <div className="wrapper-fluid">
          <div className="column-row column-row-collapse">
            <div className="column column-6 column-xs-12">
              <div className="newsletter-content-image">
              <img src={NewsletterImage} alt="Newsletter Signup" />
              </div>
            </div>
            <div className="column column-6 column-xs-12">
              <div className="newsletter-content-right">
                <h2 className="site-title site-title-large">Subscribe to Our Newsletter</h2>
                <p>
                Stay informed and connected by signing up for our monthly newsletter. Receive updates on our latest news, upcoming volunteer opportunities, and more ways to get involved.

                </p>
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

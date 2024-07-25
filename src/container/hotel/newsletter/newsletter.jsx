import React from "react"
import { IoIosMail } from "react-icons/io"
import NewsletterStyle from "./newsletter.style"

function NewsLetter() {
  return (
    <NewsletterStyle>
      <div className="site-section site-newsletter-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-30">
              <div className="newsletter-left-content">
                <span>
                  <IoIosMail size={40} />
                </span>
                <h2 className="site-title site-title-big">
                  Join our weekly Newsletter
                </h2>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <form action="" className="newsletter-right-content">
                <label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Email Address"
                  />
                </label>
                <input
                  type="submit"
                  id="submit"
                  className="submit column column-3"
                />
              </form>
            </div>
          </div>
        </div>
      </div>
    </NewsletterStyle>
  )
}

export default NewsLetter

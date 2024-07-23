import React from "react"
import { IoIosMail } from "react-icons/io"
import NewsletterStyle from "./newsletter.style"

function NewsLetter() {
  return (
    <NewsletterStyle>
      <div className="wrapper">
        <div className="column-row">
          <div className="newsletter-content column column-6  column-md-12 column-sm-12 column-row">
            <IoIosMail size={40} className="column column-2"/>
            <h2 className="column column-10">Join our weekly Newsletter</h2>
          </div>
          <form className="column column-6 column-md-12 column-sm-12 column-row">
            <label className="column column-9">
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Email Address"
              />
            </label>
            <input type="submit" id="submit" className="submit column column-3" />
          </form>
        </div>
      </div>
    </NewsletterStyle>
  )
}

export default NewsLetter

import React from "react"
import ContactUsStyle from "./contact-us.style"
import GetInTouchItem from "./get-in-touch-item/get-in-touch-item"
import { graphql, useStaticQuery } from "gatsby"
import { socialIcons } from "../../../common/data/social-icons"

function ContactUs() {
  const data = useStaticQuery(graphql`
    query cryptoContactUs {
      allCryptoJson {
        edges {
          node {
            cryptoGetInTouch {
              icon
              text
            }
          }
        }
      }
    }
  `)

  const {cryptoGetInTouch } = data.allCryptoJson.edges[0].node;

  return (
    <ContactUsStyle>
      <div className="site-section site-contact-section">
        <div className="contact-section-content">
          <div className="wrapper">
            <div className="column-row">
              <div className="column column-6 column-sm-12 mb-sm-30">
                <h2 className="site-title site-title-big mb-30">
                  Get In Touch
                </h2>
                <div className="contact-info-wrapper">
                  {cryptoGetInTouch &&
                    cryptoGetInTouch.map(({ text, icon }, index) => {
                      const Icon = socialIcons[icon]
                      return <GetInTouchItem key={`${text}-${index}`} text={text} icon={Icon && <Icon size={40} color="var(--site-primary-color)"/>} />
                    })}
                </div>
              </div>
              <div className="column column-6 column-sm-12">
                <div className="contact-us-form">
                  <h3 className="site-title site-title-big mb-30">
                    Let's Get in touch with us
                  </h3>
                  <form>
                    <div className="form-item mb-20">
                      <label htmlFor="name" hidden >Name
                        <input
                          type="text"
                          name="name"
                          id="name"
                          placeholder="Name"
                        />
                      </label>
                    </div>
                    <div className="form-item mb-20">
                      <label htmlFor="email" hidden>Email
                        
                      </label>
                      <input
                          type="text"
                          name="email"
                          id="email"
                          placeholder="Email Address"
                        />
                    </div>
                    <div className="form-item mb-20">
                      <label htmlFor="text" hidden>
                        Messages
                      </label>
                      <textarea
                          name="Message"
                          id="message"
                          placeholder="Message"
                        >
                        </textarea>
                    </div>
                    <input
                      type="submit"
                      value="Send Message"
                      className="button button-rounded-small"
                    />
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="subscribe-to-us">
          <div className="wrapper">
            <div className="column-row">
              <div className="column column-6 column-xs-12 mb-xs-30">
                <h3 className="site-title site-title-big">
                  Subscribe Newsletter
                </h3>
              </div>
              <div className="column column-6 column-xs-12">
                <form className="subscribe-input-wrapper">
                  <div className="column-row">
                    <div className="column column-8 column-xs-12">
                      <input
                        type="email"
                        name="email"
                        id="email"
                        placeholder="Enter your email"
                      />
                    </div>
                    <div className="column column-4 column-xs-12">
                      <input
                        type="submit"
                        name="submit"
                        id="submit"
                        value="Subscribe"
                      />
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ContactUsStyle>
  )
}

export default ContactUs

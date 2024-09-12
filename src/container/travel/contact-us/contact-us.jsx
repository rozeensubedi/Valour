import React, { useState } from "react"
import ContactUsStyle from "./contact-us.style"
import AccordianItem from "../../../common/components/faq-item"
import { FaLongArrowAltRight } from "react-icons/fa"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function ContactUs() {
  const data = useStaticQuery(graphql`
    query travelContactUs {
      allTravelJson {
        edges {
          node {
            travelAccordions {
              content
              contentList
              title
              image {
                childImageSharp {
                  gatsbyImageData
                }
              }
            }
          }
        }
      }
    }
  `)

  const { travelAccordions } = data.allTravelJson.edges[0].node

  const [panel, setPanel] = useState("panel1")

  const handleFormSubmit = event => {
    event.preventDefault()
    // Add form submission logic here
  }

  return (
    <ContactUsStyle>
      <div className="site-section section-spacing-medium site-contact-section">
        <div className="wrapper">
          <div className="column-row column-row-collapse">
            <div className="column column-6 column-sm-12">
              <div className="contact-content contact-left-content">
                {travelAccordions &&
                  travelAccordions.map(
                    ({ title, image, content, contentList }, index) => {
                      const newImage = getImage(image.childImageSharp)
                      return (
                        <AccordianItem
                          key={`${title}-${index}`}
                          title={title}
                          content={
                            <div className="column-row">
                              <div className="column column-4 column-xs-12 mb-xs-20">
                                <img
                                  src={newImage.images.fallback.src}
                                  alt={title}
                                  height={"100%"}
                                  width={"100%"}
                                  loading="lazy"
                                />
                              </div>
                              <div className="column column-8 column-xs-12">
                                <h3 className="site-title site-title-small mb-10">
                                  {content}{" "}
                                </h3>
                                {contentList &&
                                  contentList.map((contentItem, index) => {
                                    return (
                                      <span key={`${contentItem}-${index}`}>
                                        <FaLongArrowAltRight
                                          size={30}
                                          color="var(--site-primary-color)"
                                        />
                                        {contentItem}
                                      </span>
                                    )
                                  })}
                              </div>
                            </div>
                          }
                          expanded={panel}
                          handleChange={() => {
                            setPanel(`panel${index}`)
                          }}
                          panel={`panel${index}`}
                        />
                      )
                    }
                  )}
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="contact-content contact-right-content">
                <h3 className="site-title site-title-big">Keep In Touch</h3>
                <form action="" onSubmit={handleFormSubmit}>
                  <div className="column-row">
                    <div className="column column-6 column-xs-12 mb-20">
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        placeholder="First Name"
                      />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="Your Email"
                      />
                      <input
                        type="text"
                        id="query"
                        name="query"
                        placeholder="How Can I Help you?"
                      />
                    </div>
                    <div className="column column-6 column-xs-12 mb-xs-20">
                      <input
                        type="text"
                        id="query"
                        name="query"
                        placeholder="How Can I Help you?"
                      />

                      <input
                        type="number"
                        id="phone"
                        name="phone"
                        placeholder="Mobile Number"
                      />
                      <input
                        type="text"
                        id="messages"
                        name="messages"
                        placeholder="Your Messages"
                      />
                    </div>
                    <div className="column column-6 column-xs-12">
                      <input
                        type="submit"
                        className="button contact-submit"
                        value={"Booking"}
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

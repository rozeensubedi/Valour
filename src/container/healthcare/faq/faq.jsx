import React, { useState } from "react"
import PlaceholderPortrait from "../../../common/assets/images/placeholder-portrait.webp"
import FaqStyleWrapper from "./faq.style"
import AccordianItem from "../../../common/components/faq-item"
import { graphql, useStaticQuery } from "gatsby"
import { socialIcons } from "../../../common/data/social-icons"

function Faq() {
  const data = useStaticQuery(graphql`
    query healthcareFaq {
      allHealthcareJson {
        edges {
          node {
            healthcareFaqs {
              closingIcon
              content
              openingIcon
              title
            }
          }
        }
      }
    }
  `)

  const { healthcareFaqs } = data.allHealthcareJson.edges[0].node

  const [expanded, setExpanded] = useState("panel0")

  return (
    <FaqStyleWrapper>
      <div className="site-section site-faq-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12" data-aos="flip-up">
              <header className="section-header">
                <span className="sub-title">FAQS</span>
                <h2 className="site-title site-title-big">
                  Frequently Asked Questions <br /> Have Any Queries?
                </h2>
              </header>
              <div className="faq-wrapper">
                {healthcareFaqs &&
                  healthcareFaqs.map(
                    ({ title, content, openingIcon, closingIcon }, index) => {
                      let prefix = index > 9 ? index : "0" + index
                      const OpeningIcon = socialIcons[openingIcon];
                      const ClosingIcon = socialIcons[closingIcon];
                      return (
                        <AccordianItem
                          key={`accordianfaq-${index}`}
                          expanded={expanded}
                          openingIcon={<OpeningIcon/>}
                          closingIcon={<ClosingIcon/>}
                          handleChange={() => {
                            setExpanded(`panel${index}`)
                          }}
                          panel={`panel${index}`}
                          title={`${prefix}. ${title}`}
                          content={content}
                        />
                      )
                    }
                  )}
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="faq-content-image">
                <img src={PlaceholderPortrait} loading="lazy" alt="Faq Placeholder" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </FaqStyleWrapper>
  )
}

export default Faq

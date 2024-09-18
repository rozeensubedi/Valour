import React, { useState } from "react"
import AccordianItem from "../../../common/components/faq-item"
import FaqStyleWrapper from "./faq.style"
import PlaceholderSquare from "../../../common/assets/images/placeholder-square.webp"
import ContentImage from "./content-image/content-image"
import { graphql, useStaticQuery } from "gatsby"
function Faq({ faq }) {
  const data = useStaticQuery(graphql`
    query hostingFaq {
      allHostingJson {
        edges {
          node {
            hostingFaq {
              content
              title
            }
          }
        }
      }
    }
  `)

  const { hostingFaq } = data.allHostingJson.edges[0].node

  const [panel, changePanel] = useState("panel0")
  return (
    <FaqStyleWrapper className="site-section site-faq-section">
      <div className="wrapper">
        <div className="column-row">
          <div className="column column-6 column-md-12 column-sm-12 mb-sm-50">
            <ContentImage image={PlaceholderSquare} />
          </div>
          <div className="column column-6 column-md-12 column-sm-12">
            <div className="faq-content-wrapper">
              <header className="section-header">
                <span className="sub-title">FAQs</span>
                <h2 className="site-title site-title-big">
                  Have Questions? We've Got Answers.
                </h2>
              </header>
              {hostingFaq &&
                hostingFaq.map(({ title, content }, index) => {
                  return (
                    <AccordianItem
                      key={`faqItem${index}`}
                      title={title}
                      content={content}
                      expanded={panel}
                      handleChange={() => {
                        changePanel(`panel${index}`)
                      }}
                      panel={`panel${index}`}
                    />
                  )
                })}
            </div>
          </div>
        </div>
      </div>
    </FaqStyleWrapper>
  )
}
export default Faq

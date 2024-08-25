import React, { useState } from "react"
import FaqImage from "../../../common/assets/images/healthcare/faq/faq-image.webp"
import FaqStyleWrapper from "./faq.style"
import AccordianItem from "../../../common/components/faq-item"
import { data } from "../../../common/data/healthcare"

function Faq() {
  const [expanded, setExpanded] = useState("panel0")

  const { faqs } = data
  return (
    <FaqStyleWrapper>
      <div className="site-section site-faq-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12" data-aos="flip-up">
              <span className="sub-title">FAQS</span>
              <h2 className="site-title site-title-big mb-50">
              Frequently Asked Questions <br /> Have Any Queries?
              </h2>
              <div className="faq-wrapper">
                {faqs.map(
                  ({ title, content, openingIcon, closingIcon }, index) => {
                    let prefix = index > 9 ? index : "0" + index
                    return (
                      <AccordianItem
                        key={`accordianfaq-${index}`}
                        expanded={expanded}
                        openingIcon={openingIcon}
                        closingIcon={closingIcon}
                        handleChange={() => {
                          setExpanded(`panel${index}`)
                        }}
                        panel={`panel${index}`}
                        title={`${prefix} ${title}`}
                        content={content}
                      />
                    )
                  }
                )}
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <img src={FaqImage} loading="lazy" alt="Faq Placeholder"/>
            </div>
          </div>
        </div>
      </div>
    </FaqStyleWrapper>
  )
}

export default Faq

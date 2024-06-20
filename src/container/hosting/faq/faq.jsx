import React, { useState } from "react"
import AccordianItem from "../../../common/components/faq-item"
import FaqStyleWrapper from "./faq.style"
import FaqImage from "../../../common/assets/images/hosting/faq/faq-img.jpg"

function Faq() {
  const [panel, changePanel] = useState("panel1")
  return (
    <FaqStyleWrapper>
      <div className="site-section site-faq-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6">
              <div className="faq-content-image">
                <img src={FaqImage} />
              </div>
              <div className="experince-year">
                <span className="experince-number">5+</span>
                <span className="experince-title">Year Experince</span>
              </div>
            </div>
            <div className="column column-6">
              <div className="faq-content-wrapper">
                <span className="sub-title">FAQs</span>
                <h2 className="site-title site-title-big mb-40">
                  Have Questions? We've Got Answers.
                </h2>
                <AccordianItem
                  title="Why buy a domain name from hostie? "
                  content="Above all else, we strive to deliver outstanding customer experiences. When you buy a domain name from hostie, we guarantee it will be handed over."
                  expanded={panel}
                  handleChange={() => {
                    changePanel("panel1")
                  }}
                  panel={`panel1`}
                />
                <AccordianItem
                  title="How does domain registration work?"
                  content="Above all else, we strive to deliver outstanding customer experiences. When you buy a domain name from hostie, we guarantee it will be handed over."
                  expanded={panel}
                  handleChange={() => {
                    changePanel("panel2")
                  }}
                  panel={`panel2`}
                />
                <AccordianItem
                  title="Why is domain name registration required?"
                  content="Above all else, we strive to deliver outstanding customer experiences. When you buy a domain name from hostie, we guarantee it will be handed over."
                  expanded={panel}
                  handleChange={() => {
                    changePanel("panel3")
                  }}
                  panel={`panel3`}
                />
                <AccordianItem
                  title="Why is domain name registration required?"
                  content="Above all else, we strive to deliver outstanding customer experiences. When you buy a domain name from hostie, we guarantee it will be handed over."
                  expanded={panel}
                  handleChange={() => {
                    changePanel("panel4")
                  }}
                  panel={`panel4`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </FaqStyleWrapper>
  )
}

export default Faq

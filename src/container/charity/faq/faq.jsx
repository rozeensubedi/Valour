import React, { useState } from "react"
import FaqStyle from "./faq.style"
import FaqImgOne from "../../../common/assets/images/charity/faq/faq-image-one.webp"
import FaqImgTwo from "../../../common/assets/images/charity/faq/faq-image-two.webp"
import FaqImgThree from "../../../common/assets/images/charity/faq/faq-image-three.webp"
import AccordianItem from "../../../common/components/faq-item"
import {
  MdOutlineKeyboardArrowUp,
  MdOutlineKeyboardArrowDown,
} from "react-icons/md"

function Faq({ faqs }) {
  const [panel, setPanel] = useState("panel0")
  return (
    <FaqStyle id="faq">
      <div className="site-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-md-12 column-sm-12 mb-md-30 mb-sm-30">
              <span className="sub-title">FAQs</span>
              <h2 className="site-title site-title-big">
              Frequently Asked Questions About Our Donation Center
              </h2>
              <p>
              Explore our FAQs to find answers to common questions about our donation process, how we support those in need, and how you can get involved. We're here to provide clarity and support every step of the way.

              </p>
              <div className="faq-accordian-wrapper">
                {faqs &&
                  faqs.map(({ question, content }, index) => {
                    return (
                      <AccordianItem
                        key={`panel-${index}`}
                        openingIcon={<MdOutlineKeyboardArrowUp />}
                        closingIcon={<MdOutlineKeyboardArrowDown />}
                        title={
                          <div className="faq-accordian-content">
                            <span>0{index + 1}.</span>
                            <h3 className="site-title site-title-small">
                              {question}
                            </h3>
                          </div>
                        }
                        content={content}
                        expanded={panel}
                        handleChange={value => {
                          setPanel(`panel${index}`)
                        }}
                        panel={`panel${index}`}
                      />
                    )
                  })}
              </div>
            </div>
            <div className="column column-6 column-md-12 column-sm-12">
              <div className="faq-content-image">
                <div className="faq-image faq-image-one">
                <img src={FaqImgOne} alt="FAQ section one" loading="lazy"/>
                </div>
                <div className="faq-image faq-image-two">
                  <img src={FaqImgTwo} alt="Faq section" loading="lazy"/>
                </div>
                <div className="faq-image faq-image-three">
                  <img src={FaqImgThree} alt="Faq section" loading="lazy"/>
                </div>
                <div className="faq-shape-image"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FaqStyle>
  )
}

export default Faq

import React, { useState } from "react"
import FaqStyle from "./faq.style"
import AccordianItem from "../../../common/components/faq-item"

function Faq({ faqOne, faqTwo }) {
  const [panel1, setPanel1] = useState("panel10")
  const [panel2, setPanel2] = useState("panel20")
  return (
    <FaqStyle id="faq">
      <div className="site-section site-faq-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Faq's</span>
            <h2 className="site-title site-title-big">Have Any Questions?</h2>
            <div className="section-subtitle">
              Frequently asked questions (FAQ) or Questions and Answers (Q&A),
              are listed questions and answers, all supposed to be commonly
              asked in some context.
            </div>
            <p></p>
          </header>
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-10">
              <div className="faq-left-content">
                {faqOne &&
                  faqOne.map(
                    (
                      { titleText, openingIcon, closingIcon, content },
                      index
                    ) => {
                      console.log(`panel1${index}`)
                      return (
                        <div
                          key={`${titleText}-${index}`}
                          className={`faq-accordian-item mb-20 ${(index =
                            faqOne.length - 1 ? "" : "mb-10")}`}
                        >
                          <AccordianItem
                            title={
                              <div className="accordian-title-content">
                                <span className="accordian-question">q.</span>
                                <h3 className="site-title site-title-small">
                                  {titleText}
                                </h3>
                              </div>
                            }
                            openingIcon={openingIcon}
                            closingIcon={closingIcon}
                            content={content}
                            expanded={panel1}
                            handleChange={() => {
                              setPanel1(`panel1${index}`)
                            }}
                            panel={`panel1${index}`}
                          />
                        </div>
                      )
                    }
                  )}
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="faq-right-content">
                {faqTwo &&
                  faqTwo.map(
                    (
                      { titleText, openingIcon, closingIcon, content },
                      index
                    ) => {
                      return (
                        <div
                          key={`${titleText}-${index}`}
                          className={`faq-accordian-item mb-20 ${(index =
                            faqTwo.length - 1 ? "" : "mb-10")}`}
                        >
                          <AccordianItem
                            title={
                              <div className="accordian-title-content">
                                <span className="accordian-question">q.</span>
                                <h3 className="site-title site-title-small">
                                  {titleText}
                                </h3>
                              </div>
                            }
                            openingIcon={openingIcon}
                            closingIcon={closingIcon}
                            content={content}
                            expanded={panel2}
                            handleChange={() => {
                              setPanel2(`panel2${index}`)
                            }}
                            panel={`panel2${index}`}
                          />
                        </div>
                      )
                    }
                  )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </FaqStyle>
  )
}

export default Faq

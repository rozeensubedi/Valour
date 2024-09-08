import React, { useState } from "react"
import FaqStyle from "./faq.style"
import AccordianItem from "../../../common/components/faq-item"
import { graphql, useStaticQuery } from "gatsby"
import { socialIcons } from "../../../common/data/social-icons"

function Faq() {
  const data = useStaticQuery(graphql`
    query cryptoFaq {
      allCryptoJson {
        edges {
          node {
            cryptoFaqsOne {
              closingIcon
              content
              openingIcon
              titleText
            }
            cryptoFaqsTwo {
              closingIcon
              content
              openingIcon
              titleText
            }
          }
        }
      }
    }
  `)
  const {cryptoFaqsOne, cryptoFaqsTwo} = data.allCryptoJson.edges[0].node;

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
              Frequently Asked Questions (FAQ) or Questions and Answers (Q&A)
              provide a list of common queries and their answers, addressing the
              most common concerns in a given context.
            </div>
            <p></p>
          </header>
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-10">
              <div className="faq-left-content">
                {cryptoFaqsOne &&
                  cryptoFaqsOne.map(
                    (
                      { titleText, openingIcon, closingIcon, content },
                      index
                    ) => {
                      const OpeningIcon = socialIcons[openingIcon];
                      const ClosingIcon = socialIcons[closingIcon];
                      return (
                        <div
                          key={`${titleText}-${index}`}
                          className={`faq-accordian-item mb-20 ${
                            index === cryptoFaqsOne.length - 1 ? "" : "mb-10"
                          }`}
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
                            openingIcon={OpeningIcon && <OpeningIcon size={20}/>}
                            closingIcon={ClosingIcon && <ClosingIcon size={20}/>}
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
                {cryptoFaqsTwo &&
                  cryptoFaqsTwo.map(
                    (
                      { titleText, openingIcon, closingIcon, content },
                      index
                    ) => {
                      let OpeningIcon = socialIcons[openingIcon];
                      let ClosingIcon = socialIcons[closingIcon];

                      return (
                        <div
                          key={`${titleText}-${index}`}
                          className={`faq-accordian-item mb-20 ${
                            index === cryptoFaqsTwo.length - 1 ? "" : "mb-10"
                          }`}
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
                            openingIcon={OpeningIcon && <OpeningIcon size={20}/>}
                            closingIcon={ClosingIcon && <ClosingIcon size={20}/>}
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

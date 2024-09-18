import React, { useState } from "react"
import FaqStyle from "./faq.style"
import InputImageSquareOne from "../../../../src/common/assets/images/placeholder-square.webp"
import InputImagePortrait from "../../../../src/common/assets/images/placeholder-portrait.webp"
import InputImageSquareTwo from "../../../../src/common/assets/images/placeholder-square.webp"
import AccordianItem from "../../../common/components/faq-item"
import {
  MdOutlineKeyboardArrowUp,
  MdOutlineKeyboardArrowDown,
} from "react-icons/md"
import { graphql, useStaticQuery } from "gatsby"

function Faq({ faqs }) {

  const data = useStaticQuery(graphql`
    query charityFaq {
  allCharityJson {
    edges {
      node {
        charityFaqs {
          content
          question
        }
      }
    }
  }
}
    `);

    const {charityFaqs} = data.allCharityJson.edges[0].node;

  const [panel, setPanel] = useState("panel0")
  return (
    <FaqStyle id="faq">
      <div className="site-section site-faq-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-md-12 column-sm-12 mb-md-30 mb-sm-30">
              <header className="section-header">
                <span className="sub-title">our faq now</span>
                <h2 className="site-title site-title-big">
                  Find Answers, Get Involved, Make an Impact
                </h2>
                <div className="section-subtitle">
                  Find answers to your questions and learn how to get involved.
                  Our FAQs provide clear information on our programs, donations,
                  and volunteer opportunities.
                </div>
              </header>
              <div className="faq-accordian-wrapper">
                {charityFaqs &&
                  charityFaqs.map(({ question, content }, index) => {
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
                  <img
                    src={InputImageSquareOne}
                    alt="FAQ section one"
                    loading="lazy"
                  />
                </div>
                <div className="faq-image faq-image-two">
                  <img src={InputImagePortrait} alt="Faq section" loading="lazy" />
                </div>
                <div className="faq-image faq-image-three">
                  <img
                    src={InputImageSquareTwo}
                    alt="Faq section"
                    loading="lazy"
                  />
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

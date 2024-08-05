import React, { useState } from "react"
import FaqStyle from "./faq.style"
import AccordianItem from "../../../common/components/faq-item"
import { FiMinus } from "react-icons/fi"
import { FaPlus } from "react-icons/fa6"

function Faq() {
  const [panel, setPanel] = useState("panel1")
  return (
    <FaqStyle>
      <div className="site-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4 column-md-12 column-sm-12">
              <div className="faq-heading-section">
                <h3 className="site-title site-title-big">
                  Frequently Asked Questions
                </h3>
                <p>Do you have nay kind of questions? We're here to help.</p>
                <img src="" />
              </div>
            </div>
            <div className="column column-8 column-md-12 column-sm-12">
              <div className="faq-area">
                <div className="accordian-item-wrapper mb-20">
                  <AccordianItem
                    title={
                      <div className="accordian-title-wrapper">
                        <span className="number-wrapper">1</span>
                        <span>How to buy FOX tokens?</span>
                      </div>
                    }
                    openingIcon={<FiMinus size={30} />}
                    closingIcon={<FaPlus size={30} />}
                    content="It's very simple! Register here. In your personal account, create a wallet where you can store your FOX tokens. Then just send any amount to the displayed address in your office."
                    expanded={panel}
                    handleChange={() => {
                      setPanel("panel1")
                    }}
                    panel={"panel1"}
                  />
                </div>
                <div className="accordian-item-wrapper mb-20">
                  <AccordianItem
                    title={
                      <div className="accordian-title-wrapper">
                        <span className="number-wrapper">1</span>
                        <span>How to buy FOX tokens?</span>
                      </div>
                    }
                    openingIcon={<FiMinus size={30} />}
                    closingIcon={<FaPlus size={30} />}
                    content="It's very simple! Register here. In your personal account, create a wallet where you can store your FOX tokens. Then just send any amount to the displayed address in your office."
                    expanded={panel}
                    handleChange={() => {
                      setPanel("panel2")
                    }}
                    panel={"panel2"}
                  />
                </div>
                <div className="accordian-item-wrapper mb-20">
                  <AccordianItem
                    title={
                      <div className="accordian-title-wrapper">
                        <span className="number-wrapper">1</span>
                        <span>How to buy FOX tokens?</span>
                      </div>
                    }
                    openingIcon={<FiMinus size={30} />}
                    closingIcon={<FaPlus size={30} />}
                    content="It's very simple! Register here. In your personal account, create a wallet where you can store your FOX tokens. Then just send any amount to the displayed address in your office."
                    expanded={panel}
                    handleChange={() => {
                      setPanel("panel3")
                    }}
                    panel={"panel3"}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FaqStyle>
  )
}

export default Faq

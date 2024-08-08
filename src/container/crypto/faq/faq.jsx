import React, { useState } from "react"
import FaqStyle from "./faq.style"
import AccordianItem from "../../../common/components/faq-item"
import { FiMinus } from "react-icons/fi"
import { FaPlus } from "react-icons/fa6"

function Faq() {
  const [panel, setPanel] = useState("panel1")
  return (
    <FaqStyle>
      <div className="site-section site-faq-section">
        <div className="wrapper">
          <header className="site-header text-center mb-50">
            <span className="sub-title">Faq's</span>
            <h2 className="site-title site-title-big">Have Any Questions?</h2>
            <p>
              Frequently asked questions (FAQ) or Questions and Answers (Q&A),
              are listed questions and answers, all supposed to be commonly
              asked in some context
            </p>
          </header>
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-10">
              <div className="faq-left-content">
                <div className="faq-accordian-item mb-10">
                  <AccordianItem
                    title={
                      <div className="accordian-title-content">
                        <span className="accordian-question">q.</span>
                        <h3 className="site-title site-title-small">
                          How to buy FOX tokens?
                        </h3>
                      </div>
                    }
                    openingIcon={<FiMinus size={20} />}
                    closingIcon={<FaPlus size={20} />}
                    content="It's very simple! Register here. In your personal account, create a wallet where you can store your FOX tokens. Then just send any amount to the displayed address in your office."
                    expanded={panel}
                    handleChange={() => {
                      setPanel("panel1")
                    }}
                    panel={"panel1"}
                  />
                </div>
                <div className="faq-accordian-item mb-10">
                  <AccordianItem
                    title={
                      <div className="accordian-title-content">
                        <span className="accordian-question">q.</span>
                        <h3 className="site-title site-title-small">
                          How to buy FOX tokens?
                        </h3>
                      </div>
                    }
                    openingIcon={<FiMinus size={20} />}
                    closingIcon={<FaPlus size={20} />}
                    content="It's very simple! Register here. In your personal account, create a wallet where you can store your FOX tokens. Then just send any amount to the displayed address in your office."
                    expanded={panel}
                    handleChange={() => {
                      setPanel("panel2")
                    }}
                    panel={"panel2"}
                  />
                </div>
                <div className="faq-accordian-item mb-10">
                  <AccordianItem
                    title={
                      <div className="accordian-title-content">
                        <span className="accordian-question">q.</span>
                        <h3 className="site-title site-title-small">
                          How to buy FOX tokens?
                        </h3>
                      </div>
                    }
                    openingIcon={<FiMinus size={20} />}
                    closingIcon={<FaPlus size={20} />}
                    content="It's very simple! Register here. In your personal account, create a wallet where you can store your FOX tokens. Then just send any amount to the displayed address in your office."
                    expanded={panel}
                    handleChange={() => {
                      setPanel("panel3")
                    }}
                    panel={"panel3"}
                  />
                </div>
                <div className="faq-accordian-item mb-10">
                  <AccordianItem
                    title={
                      <div className="accordian-title-content">
                        <span className="accordian-question">q.</span>
                        <h3 className="site-title site-title-small">
                          How to buy FOX tokens?
                        </h3>
                      </div>
                    }
                    openingIcon={<FiMinus size={20} />}
                    closingIcon={<FaPlus size={20} />}
                    content="It's very simple! Register here. In your personal account, create a wallet where you can store your FOX tokens. Then just send any amount to the displayed address in your office."
                    expanded={panel}
                    handleChange={() => {
                      setPanel("panel4")
                    }}
                    panel={"panel4"}
                  />
                </div>
                <div className="faq-accordian-item">
                  <AccordianItem
                    title={
                      <div className="accordian-title-content">
                        <span className="accordian-question">q.</span>
                        <h3 className="site-title site-title-small">
                          How to buy FOX tokens?
                        </h3>
                      </div>
                    }
                    openingIcon={<FiMinus size={20} />}
                    closingIcon={<FaPlus size={20} />}
                    content="It's very simple! Register here. In your personal account, create a wallet where you can store your FOX tokens. Then just send any amount to the displayed address in your office."
                    expanded={panel}
                    handleChange={() => {
                      setPanel("panel5")
                    }}
                    panel={"panel5"}
                  />
                </div>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="faq-right-content">
                <div className="faq-accordian-item mb-10">
                  <AccordianItem
                    title={
                      <div className="accordian-title-content">
                        <span className="accordian-question">q.</span>
                        <h3 className="site-title site-title-small">
                          How to buy FOX tokens?
                        </h3>
                      </div>
                    }
                    openingIcon={<FiMinus size={20} />}
                    closingIcon={<FaPlus size={20} />}
                    content="It's very simple! Register here. In your personal account, create a wallet where you can store your FOX tokens. Then just send any amount to the displayed address in your office."
                    expanded={panel}
                    handleChange={() => {
                      setPanel("panel1")
                    }}
                    panel={"panel1"}
                  />
                </div>
                <div className="faq-accordian-item mb-10">
                  <AccordianItem
                    title={
                      <div className="accordian-title-content">
                        <span className="accordian-question">q.</span>
                        <h3 className="site-title site-title-small">
                          How to buy FOX tokens?
                        </h3>
                      </div>
                    }
                    openingIcon={<FiMinus size={20} />}
                    closingIcon={<FaPlus size={20} />}
                    content="It's very simple! Register here. In your personal account, create a wallet where you can store your FOX tokens. Then just send any amount to the displayed address in your office."
                    expanded={panel}
                    handleChange={() => {
                      setPanel("panel2")
                    }}
                    panel={"panel2"}
                  />
                </div>
                <div className="faq-accordian-item mb-10">
                  <AccordianItem
                    title={
                      <div className="accordian-title-content">
                        <span className="accordian-question">q.</span>
                        <h3 className="site-title site-title-small">
                          How to buy FOX tokens?
                        </h3>
                      </div>
                    }
                    openingIcon={<FiMinus size={20} />}
                    closingIcon={<FaPlus size={20} />}
                    content="It's very simple! Register here. In your personal account, create a wallet where you can store your FOX tokens. Then just send any amount to the displayed address in your office."
                    expanded={panel}
                    handleChange={() => {
                      setPanel("panel3")
                    }}
                    panel={"panel3"}
                  />
                </div>
                <div className="faq-accordian-item mb-10">
                  <AccordianItem
                    title={
                      <div className="accordian-title-content">
                        <span className="accordian-question">q.</span>
                        <h3 className="site-title site-title-small">
                          How to buy FOX tokens?
                        </h3>
                      </div>
                    }
                    openingIcon={<FiMinus size={20} />}
                    closingIcon={<FaPlus size={20} />}
                    content="It's very simple! Register here. In your personal account, create a wallet where you can store your FOX tokens. Then just send any amount to the displayed address in your office."
                    expanded={panel}
                    handleChange={() => {
                      setPanel("panel4")
                    }}
                    panel={"panel4"}
                  />
                </div>
                <div className="faq-accordian-item">
                  <AccordianItem
                    title={
                      <div className="accordian-title-content">
                        <span className="accordian-question">q.</span>
                        <h3 className="site-title site-title-small">
                          How to buy FOX tokens?
                        </h3>
                      </div>
                    }
                    openingIcon={<FiMinus size={20} />}
                    closingIcon={<FaPlus size={20} />}
                    content="It's very simple! Register here. In your personal account, create a wallet where you can store your FOX tokens. Then just send any amount to the displayed address in your office."
                    expanded={panel}
                    handleChange={() => {
                      setPanel("panel5")
                    }}
                    panel={"panel5"}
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

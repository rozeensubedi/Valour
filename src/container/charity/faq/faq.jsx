import React, { useState } from "react"
import FaqStyle from "./faq.style"
import FaqImgOne from "../../../common/assets/images/charity/faq/faq-image-one.webp"
import FaqImgTwo from "../../../common/assets/images/charity/faq/faq-image-two.webp"
import FaqImgThree from "../../../common/assets/images/charity/faq/faq-image-three.webp"
import AccordianItem from "../../../common/components/faq-item"
import { MdOutlineKeyboardArrowUp, MdOutlineKeyboardArrowDown } from "react-icons/md"

function Faq() {
  const [panel, setPanel] = useState("panel1")
  return (
    <FaqStyle>
      <div className="site-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-md-12 column-sm-12 mb-md-30 mb-sm-30">
              <span className="sub-title">our faq now</span>
              <h2 className="site-title site-title-big">
                There's Donation of Center Can Do Question.
              </h2>
              <p>
                Poor address a range of simply application and infrastructure
                this of passages of available, but the majority have suffered
                poor alteration in some form.
              </p>
              <div className="faq-accordian-wrapper">
                <AccordianItem
                  openingIcon={<MdOutlineKeyboardArrowUp />}
                  closingIcon={<MdOutlineKeyboardArrowDown />}
                  title={
                    <div className="faq-accordian-content">
                      <span>01.</span>
                      <h3 className="site-title site-title-small">
                        Inspire Raised Why is it important ?
                      </h3>
                    </div>
                  }
                  content={
                    "There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words."
                  }
                  expanded={panel}
                  handleChange={value => {
                    setPanel("panel1")
                  }}
                  panel={`panel1`}
                />
                <AccordianItem
                  openingIcon={<MdOutlineKeyboardArrowUp />}
                  closingIcon={<MdOutlineKeyboardArrowDown />}
                  title={
                    <div className="faq-accordian-content">
                      <span>02.</span>
                      <h3 className="site-title site-title-small">
                        Inspire Raised Why is it important ?
                      </h3>
                    </div>
                  }
                  content={
                    "There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words."
                  }
                  expanded={panel}
                  handleChange={value => {
                    setPanel("panel2")
                  }}
                  panel={`panel2`}
                />
                <AccordianItem
                  openingIcon={<MdOutlineKeyboardArrowUp />}
                  closingIcon={<MdOutlineKeyboardArrowDown />}
                  title={
                    <div className="faq-accordian-content">
                      <span>03.</span>
                      <h3 className="site-title site-title-small">
                        Inspire Raised Why is it important ?
                      </h3>
                    </div>
                  }
                  content={
                    "There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words."
                  }
                  expanded={panel}
                  handleChange={value => {
                    setPanel("panel3")
                  }}
                  panel={`panel3`}
                />
                <AccordianItem
                  openingIcon={<MdOutlineKeyboardArrowUp />}
                  closingIcon={<MdOutlineKeyboardArrowDown />}
                  title={
                    <div className="faq-accordian-content">
                      <span>04.</span>
                      <h3 className="site-title site-title-small">
                        Inspire Raised Why is it important ?
                      </h3>
                    </div>
                  }
                  content={
                    "There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words."
                  }
                  expanded={panel}
                  handleChange={value => {
                    setPanel("panel4")
                  }}
                  panel={`panel4`}
                />
              </div>
            </div>
            <div className="column column-6 column-md-12 column-sm-12">
              <div className="faq-content-image">
                <div className="faq-image faq-image-one">
                  <img src={FaqImgOne} alt="Faq section image" />
                </div>
                <div className="faq-image faq-image-two">
                  <img src={FaqImgTwo} alt="Faq section image" />
                </div>
                <div className="faq-image faq-image-three">
                  <img src={FaqImgThree} alt="Faq section image" />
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

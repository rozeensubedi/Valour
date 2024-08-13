import React, { useState } from "react"
import FaqStyle from "./faq.style"
import FaqImgOne from "../../../common/assets/images/charity/faq/faq-image-one.webp"
import FaqImgTwo from "../../../common/assets/images/charity/faq/faq-image-two.webp"
import FaqImgThree from "../../../common/assets/images/charity/faq/faq-image-three.webp"
import AccordianItem from "../../../common/components/faq-item"
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io"

function Faq() {
  const [panel, setPanel] = useState("panel1")
  return (
    <FaqStyle>
      <div className="site-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6">
              <span className="sub-title">our faq now</span>
              <h2 className="site-title site-title-big">
                There's Donation of Center Can Do Question.
              </h2>
              <p>
                Poor address a range of simply application and infrastructure
                this of passages of available, but the majority have suffered
                poor alteration in some form.
              </p>
              <div className="faq-wrapper-charity">
                <AccordianItem
                  openingIcon={<IoIosArrowUp />}
                  closingIcon={<IoIosArrowDown />}
                  title={"Title"}
                  content={"Content"}
                  expanded={panel}
                  handleChange={value => {
                    setPanel("panel1")
                  }}
                  panel={`panel1`}
                />
                <AccordianItem
                  openingIcon={<IoIosArrowUp />}
                  closingIcon={<IoIosArrowDown />}
                  title={
                    <div className="accordian-title-wrapper">
                      <span>01.</span>
                      <span>Inspire Raised Why is it important ?</span>
                    </div>
                  }
                  content={"There are many variations of passages the majority have suffered alteration in some fo injected humour, or randomised words."}
                  expanded={panel}
                  handleChange={value => {
                    setPanel("panel2")
                  }}
                  panel={`panel2`}
                />
              </div>
            </div>
            <div className="column column-6">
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </FaqStyle>
  )
}

export default Faq

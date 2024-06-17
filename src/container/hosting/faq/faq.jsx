import React, {useState} from "react"
import AccordianItem from "../../../common/components/faq-item"
import FaqStyleWrapper from "./faq.style"
import FaqImage from "../../../common/assets/images/hosting/faq/faq-img.jpg"

function Faq() {
  const [panel, changePanel] = useState('panel1');
  return (
    <FaqStyleWrapper>
      <div className="wrapper">
        <div className="column-row">
          <div className="column column-6">
            <div className="faq-content-wrapper">
              <h2>FAQ</h2>

              <AccordianItem
                title="This is a title"
                content="This is a content"
                expanded={panel}
                handleChange={() => {
                  changePanel('panel1');
                }}
                panel={`panel1`}
              />
              <AccordianItem
                title="This is a title"
                content="This is a content"
                expanded={panel}
                handleChange={() => {
                  changePanel('panel2');
                }}
                panel={`panel2`}
              />
            </div>
          </div>
          <div className="column column-6">
            <div className="faq-image-wrapper">
              <img src={FaqImage} />
            </div>
          </div>
        </div>
      </div>
    </FaqStyleWrapper>
  )
}

export default Faq

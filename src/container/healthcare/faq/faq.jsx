import React from "react"
import FaqItem from "./faq-item"
import FaqImage from '../../../common/assets/images/healthcare/faq/faq-image.png';
import FaqStyleWrapper from "./faq.style";

function Faq() {
  return (
    <FaqStyleWrapper>
        <div className="wrapper">
      <div className="column-row">
        <div className="column column-6">
          <span className="faq-semi-title">FAQS</span>
          <h2 className="faq-title">Frequently Asked Have <br/> Any Question ?</h2>
          <div className="faq-wrapper">
           <FaqItem/>
           <FaqItem/>
           <FaqItem/>
           <FaqItem/>
          </div>
        </div>
        <div className="column column-6">
        <img src={FaqImage} loading="lazy"/>
        </div>
      </div>
    </div>
    </FaqStyleWrapper>
  )
}

export default Faq

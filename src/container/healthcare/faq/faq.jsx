import React from "react"
import FaqItem from "./faq-item"
import FaqImage from '../../../common/assets/images/healthcare/faq/faq-image.jpg';

function Faq() {
  return (
    <div className="wrapper">
      <div className="column-row">
        <div className="column column-6">
          <span>FAQS</span>
          <h2>Frequently Asked Have Any Question ?</h2>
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
  )
}

export default Faq

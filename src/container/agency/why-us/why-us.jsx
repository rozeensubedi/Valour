import React from "react"
import WhyUsImg from '../../../common/assets/images/why-us-img.jpg';
import { WhyUsStyledWrapper } from "./why-us.style";
import AccordianItem from "./accordian-item";

function WhyUs() {
  return (
   <WhyUsStyledWrapper>
     <section id="why-choose-us">
      <div className="why-choose-us-content-area">
        <span className="semi-title">why choose us</span>
        <h2>Perfect IT Technology Solutions Here</h2>
        <div className="why-choose-us-inner-content">
          <ul className="accordian-list">
            <AccordianItem/>
            <AccordianItem/>
            <AccordianItem/>
          </ul>
        </div>
      </div>
      <div className="why-choose-us-image-area">

        <figure className="image">
        <img src={WhyUsImg} alt="alt text"/>
        </figure>
        <span>Why Choose Us</span>
      </div>
    </section>
   </WhyUsStyledWrapper>
  )
}

export default WhyUs

import React, { useState } from "react"
import WhyUsImg from "../../../common/assets/images/agency/why-us/why-us-img.jpg"
import { WhyUsStyledWrapper } from "./why-us.style"
import AccordianItem from './accordian-item';
import data from '../../../common/data/Agency/index.json';


function WhyUs() {
  const [expanded, setExpanded] = useState("panel1")

  const handleChange = (panel)=> {
    setExpanded(panel)
  }
  console.log(data);
  return (
    <WhyUsStyledWrapper>
      <section id="why-choose-us">
        <div className="why-choose-us-content-area">
          <span className="semi-title">why choose us</span>
          <h2>Perfect IT Technology Solutions Here</h2>
          <div className="why-choose-us-inner-content">
            <ul className="accordian-list">
             {data.faqs.map((item, idx)=>{
              return <AccordianItem
              key={idx}
              title={item.title}
              content={item.content}
              expanded={expanded}
             handleChange={(value)=>{
              handleChange(value);
             }}
             panel={`panel${idx}`}
             />
             })}
            
            </ul>
          </div>
        </div>
        <div className="why-choose-us-image-area">
          <figure className="image">
            <img src={WhyUsImg} alt="" />
          </figure>
          <span>Why Choose Us</span>
        </div>
      </section>
    </WhyUsStyledWrapper>
  )
}

export default WhyUs

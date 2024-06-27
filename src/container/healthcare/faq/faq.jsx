import React, {useState} from "react"
import FaqItem from "./faq-item"
import FaqImage from '../../../common/assets/images/healthcare/faq/faq-image.png';
import FaqStyleWrapper from "./faq.style";
import AccordianItem from "../../../common/components/faq-item";

function Faq() {
  const [expanded, setExpanded] = useState('');
  return (
    <FaqStyleWrapper>
        <div className="wrapper">
      <div className="column-row">
        <div className="column column-6">
          <span className="faq-semi-title">FAQS</span>
          <h2 className="faq-title">Frequently Asked Have <br/> Any Question ?</h2>
          <div className="faq-wrapper">
           <AccordianItem
           expanded={expanded}
           handleChange={()=>{
            setExpanded('panel1');
           }}
           panel={'panel1'}
           title="01. What services does the clinic offer?"
           content=" Our clinic is strategically located for easy access, ensuring that you
          can reach us conveniently from various parts of the community. We also
          provide accessibility."
           />
           <AccordianItem
           expanded={expanded}
           handleChange={()=>{
            setExpanded('panel2');
           }}
           panel={'panel2'}
           title="01. What services does the clinic offer?"
           content=" Our clinic is strategically located for easy access, ensuring that you
          can reach us conveniently from various parts of the community. We also
          provide accessibility."
           />
           <AccordianItem
           expanded={expanded}
           handleChange={()=>{
            setExpanded('panel2');
           }}
           panel={'panel2'}
           title="01. What services does the clinic offer?"
           content=" Our clinic is strategically located for easy access, ensuring that you
          can reach us conveniently from various parts of the community. We also
          provide accessibility."
           />
           <AccordianItem
           expanded={expanded}
           handleChange={()=>{
            setExpanded('panel2');
           }}
           panel={'panel2'}
           title="01. What services does the clinic offer?"
           content=" Our clinic is strategically located for easy access, ensuring that you
          can reach us conveniently from various parts of the community. We also
          provide accessibility."
           />
           <AccordianItem
           expanded={expanded}
           handleChange={()=>{
            setExpanded('panel2');
           }}
           panel={'panel2'}
           title="01. What services does the clinic offer?"
           content=" Our clinic is strategically located for easy access, ensuring that you
          can reach us conveniently from various parts of the community. We also
          provide accessibility."
           />
           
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

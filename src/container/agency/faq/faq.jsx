import React, {useState} from "react"
import FaqImage from "../../../common/assets/images/agency/faq/faq.webp"
import {FaqStyle} from "./faq.style.js"
import AccordianItem from "./accordian-item"
function Faq({faqs}) {
    const [expanded, setExpanded] = useState("panel0")
    const handleChange = panel => {
        setExpanded(panel)
    }
    return (
        <FaqStyle>
            <section className="site-section site-faq-section">
                <div className="wrapper">
                    <div className="column-row">
                        <div className="column column-6 column-md-12 column-sm-12">
                            <div className="faq-left-content">
                                <header className="section-header">
                                    <span className="sub-title">why choose us</span>
                                    <h2 className="site-title site-title-big mb-50">
                                        Perfect IT Technology Solutions Here
                                    </h2>
                                </header>
                                <div className="faq-content-detail">
                                    <ul className="accordian-list">
                                        {faqs.map((item, idx) => {
                                            return (
                                                <li>
                                                    <AccordianItem
                                                        key={idx}
                                                        title={item.title}
                                                        content={item.content}
                                                        expanded={expanded}
                                                        handleChange={value => {
                                                            handleChange(value)
                                                        }}
                                                        panel={`panel${idx}`}
                                                    />
                                                </li>
                                            )
                                        })}
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="column column-6 column-md-12 column-sm-12">
                            <div className="faq-right-content">
                                <div className="faq-section-image">
                                    <img src={FaqImage} alt="FAQ Section" loading="lazy"/>
                                </div>
                                <span>Why Choose Us</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </FaqStyle>
    )
}
export default Faq

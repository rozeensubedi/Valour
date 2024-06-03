import React from 'react'
import { IoIosArrowDown } from "react-icons/io";

function AccordianItem() {
  return (
<li className="accordian-item">
              <div className="accordian-title">
                <div className="title-content">
                  <span>01.</span>
                  How to get freee immigration?
                </div>
                <span className="accordian-title-icon-wrapper">
                <IoIosArrowDown size={14}/>

                </span>
              </div>
              <div className="accordian-content">
                Sed rhoncus facilisis purus, at accumsan purus sagittis vitae.
                Nullam acelit at eros imperdiet. Pellentesque sit.
              </div>
            </li>  )
}

export default AccordianItem
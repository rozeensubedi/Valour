import React, {useState} from "react"
import { IoAddOutline } from "react-icons/io5"
import { LuMinus } from "react-icons/lu";


function FaqItem() {
  const [showItem, setShowItem] = useState(false);
  
  const toggleFaqContent = (e) => {
    console.log('Btn Click trigger.........');
    e.currentTarget.nextElementSibling.classList.toggle('faq-item-collapsible-show');
    setShowItem(!showItem);
  }

  return (
    <div className="faq-item">
      <button onClick={toggleFaqContent} className="faq-item-title">
        <span>01. What services does the clinic offer?</span>
        {!showItem ? <IoAddOutline color="blue" size={25} />: <LuMinus  color="blue" size={25} />}
      </button>
      <div className="faq-item-collapsible">
        <div className="faq-item-content">
          Our clinic is strategically located for easy access, ensuring that you
          can reach us conveniently from various parts of the community. We also
          provide accessibility.
        </div>
      </div>
    </div>
  )
}

export default FaqItem

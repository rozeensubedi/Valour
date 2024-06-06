import React, { useState } from "react"
import { IoRemoveOutline } from "react-icons/io5"
import { FaCircle } from "react-icons/fa"
import { MdOutlineError } from "react-icons/md"

function ContactUsForm() {
  const [error, ShowError] = useState(false)

  const validateForm = () => {}

  return (
    <div className="contact-us-form column column-7 column-md-12 column-sm-12">
      <div className="contact-us-section-header">
        <IoRemoveOutline size={60} />
        <FaCircle
          className="contact-us-header-circle"
          color="orange"
          size={20}
        />

        <span className="header-text">Get In touch</span>
      </div>
      <h1>Reach Out To Us</h1>
      <div className="form-section">
        <div className="column-row">
          <div className="column column-6 column-md-6 column-sm-6 form-group">
            <input type="text" placeholder="First Name" />
            {error && <span>Please fill out this field</span>}
          </div>
          <div className="column column-6 column-md-6 column-sm-6 form-group">
            <input type="text" placeholder="last Name" />
            {error && <span>Please fill out this field</span>}
          </div>
        </div>
        <div className="column-row">
          <div className="column column-6 column-md-6 column-sm-6 form-group">
            <input type="text" placeholder="First Name" />
            {error && <span>Please fill out this field</span>}
          </div>
          <div className="column column-6 column-md-6 column-sm-6 form-group">
            <input type="text" placeholder="last Name" />
            {error && <span>Please fill out this field</span>}
          </div>
        </div>
        <div className="column-row">
          <div className="column column-12 column-md-12 column-sm-12 form-group">
            <input type="text" placeholder="Company Name" />
            {error && <span>Please fill out this field</span>}
          </div>
        </div>
        <div className="column-row">
          <div className="column column-12 column-md-12 column-sm-12 form-group">
            <textarea placeholder="Additional Message" />
            {error && <span>Please fill out this field</span>}
          </div>
        </div>
        <div className="form-group submit-btn">
          <input
            type="submit"
            onClick={() => {
              ShowError(true)
            }}
            value={"submit"}
          />
        </div>
     </div>
{error && (<div className="error-message-container">
        <MdOutlineError size={20} color="red"/>
        <p>One or more fields have an error. Please check and try again.</p>
      </div>)}
    </div>
  )
}

export default ContactUsForm

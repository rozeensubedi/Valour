import React from "react"

function ContactUsForm() {
  return (
    <div className="contact-us-form column column-8">
      <div className="contact-us-section-header">
        <span>------</span>
        <span>div</span>
        <span>Get In touch</span>
      </div>
      <h1>Reach Out To Us</h1>
      <div className="form-section">
        <div className="column-row">
          <div className="column column-5 form-group">
            <input type="text" placeholder="First Name" />
          </div>
          <div className="column column-5 form-group">
            <input type="text" placeholder="last Name" />
          </div>
        </div>
        <div className="column-row">
          <div className="column column-5 form-group">
            <input type="text" placeholder="First Name" />
          </div>
          <div className="column column-5 form-group">
            <input type="text" placeholder="last Name" />
          </div>
        </div>
        <div className="column-row">
          <div className="column column-12">
            <input type="text" placeholder="Company Name" />
          </div>
        </div>
        <div className="column-row">
          <div className="column column-12">
            <input type="text" placeholder="Additional Message" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUsForm

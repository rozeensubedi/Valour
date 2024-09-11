import React from "react"

function ContactLeftContent() {
  return (
    <div className="contact-left-content">
      <header className="section-header">
        <span className="sub-title">Book With Us Now</span>
        <h2 className="site-title site-title-big">Get an Appointment</h2>
        <div className="section-subtitle">
          Discomforts should not be rejected, therefore things of this kind.
        </div>
      </header>
      <form>
        <div className="column-row">
          <div className="column column-6 column-xs-12">
            <div className="form-group">
              <label htmlFor="name " hidden>Name</label>

              <input
                type="text"
                id="name"
                name="name"
                className="form-items"
                placeholder="Your Name:"
              />
            </div>
          </div>
          <div className="column column-6 column-xs-12">
            <div className="form-group">
              <label htmlFor="email" hidden>Email</label>

              <input
                type="email"
                id="email"
                name="email"
                className="form-items"
                placeholder="Email address:"
              />
            </div>
          </div>
          <div className="column column-6 column-xs-12">
            <div className="form-group">
              <label htmlFor="department" hidden>Department</label>

              <select
                id="department"
                name="department"
                className="form-items"
                defaultValue=""
              >
                <option value="" disabled  hidden>
                  Choose Your Department
                </option>

                <option value="Department 1">Department 1</option>
                <option value="Department 2">Department 2</option>
                <option value="Department 3">Department 3</option>
              </select>
            </div>
          </div>
          <div className="column column-6 column-xs-12">
            <div className="form-group">
              <label htmlFor="doctor" hidden>Doctor</label>

              <select
                id="doctor"
                name="doctor"
                className="form-items"
                defaultValue=""
              >
                <option value="" disabled hidden>
                  Choose Your Doctor
                </option>
                <option value="Doctor 1">Doctor 1</option>
                <option value="Doctor 2">Doctor 2</option>
                <option value="Doctor 3">Doctor 3</option>
              </select>
            </div>
          </div>
          <div className="column column-6 column-xs-12">
            <div className="form-group">
              <label htmlFor="date" hidden>Date</label>

              <input
                type="date"
                id="date"
                name="date"
                className="form-items"
                placeholder="mm/dd/yyyy"
              />
            </div>
          </div>
          <div className="column column-6 column-xs-12">
            <div className="form-group">
              <label htmlFor="phone" hidden>Phone</label>

              <input
                type="number"
                id="phone"
                name="phone"
                className="form-items"
                placeholder="Phone Number"
              />
            </div>
          </div>
          <div className="column column-12">
            <label htmlFor="send-message" hidden>Message</label>

            <input
              id="send-message"
              className="send-message"
              type="submit"
              value="Send Message"
            />
          </div>
        </div>
      </form>
    </div>
  )
}

export default ContactLeftContent

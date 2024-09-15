import React from "react"
import ContactImg from "../../../common/assets/images/hosting/contact-us/contact-us.webp"
import {HiArrowLongRight} from "react-icons/hi2"
import ReactCurvedText from "react-curved-text"

function ContactFormArea() {
    return (
        <div className="column-row">
            <div className="column column-6 column-md-12 column-sm-12 mb-50">
                <header className="section-header">
                    <span className="sub-title">let's get in touch</span>
                    <h2 className="site-title site-title-big">
                        Let's work together?
                    </h2>
                </header>

                <div className="form-wrapper">
                    <form>
                        <div className="column-row">
                            <div className="column column-6">
                                <div className="form-group">
                                    <label htmlFor="name" hidden>Name</label>

                                    <input type="text" id="name" name="name" placeholder="Name"/>
                                </div>
                            </div>
                            <div className="column column-6">
                                <div className="form-group">
                                    <label htmlFor="email" hidden>Email</label>

                                    <input
                                        type="text"
                                        id="email"
                                        name="email"
                                        placeholder="Email"
                                    />
                                </div>
                            </div>

                            <div className="column column-6">
                                <div className="form-group">
                                    <label htmlFor="phone" hidden>Phone</label>

                                    <input
                                        type="number"
                                        id="phone"
                                        name="phone"
                                        placeholder="Phone"
                                    />
                                </div>
                            </div>
                            <div className="column column-6">
                                <div className="form-group">
                                    <label htmlFor="subject" hidden>Subject</label>

                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        placeholder="Subject"
                                    />
                                </div>
                            </div>

                            <div className="column column-12">
                                <div className="form-group">
                                    <label htmlFor="message" hidden>Message</label>
                                    <textarea id="message" name="message" placeholder="Message"></textarea>
                                </div>
                            </div>
                            <div className="column column-12">
                                <input
                                    className="button button-rounded-big button-outineur la  send-message"
                                    type="submit"
                                    value="Send Message"
                                />
                            </div>
                            </div>
                    </form>
                </div>
            </div>
            <div className="column column-6 column-md-12 column-sm-12">
                <div className="column-row column-row-collapse">
                    <div className="column column-4 column-xs-12">
                        <div className="content-right-info">
                            <HiArrowLongRight/>
                            <div>
                                <ReactCurvedText
                                    width={300}
                                    height={300}
                                    cx={150}
                                    cy={150}
                                    rx={100}
                                    ry={100}
                                    startOffset={50}
                                    reversed={false}
                                    text="Contact Us Contact Us Contact Us Contact Us Contact Us Contact Us"
                                    svgProps={{className: "rotating-curved-text"}}
                                    textProps={null}
                                    textPathProps={null}
                                    tspanProps={null}
                                    ellipseProps={null}
                                />
                            </div>
                            <span>
                Our excellent services give you the best output in your
                business.
              </span>
                        </div>
                    </div>
                    <div className="column column-8 column-xs-12">
                        <div className="content-image">
                            <img src={ContactImg} alt="Contact Us" loading="lazy"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ContactFormArea

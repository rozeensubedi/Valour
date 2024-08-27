import React from "react"
import FooterStyle from "./footer.style"
import FooterList from "../../../common/components/footer-list"
import ListItem from "../../../common/components/list-item"
import { FaHandHoldingHeart } from "react-icons/fa"
import { Link } from "gatsby"
import { IoLocationSharp } from "react-icons/io5"
import { MdEmail } from "react-icons/md"
import { FaPhoneAlt } from "react-icons/fa"

function Footer({ footerList }) {
  return (
    <FooterStyle>
      <div className="site-section site-footer-section">
        <div className="wrapper">
          <div className="column-row mb-40">
            <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
              <h3>Big Hearts</h3>
              <p>
                We're curious, passionate, and committed to helping nonprofits
                learn and grow. Donate now !
              </p>
              <a href="#" className="button" aria-label="Donate Now">
                <span>Donate Now</span>
                <FaHandHoldingHeart
                  color="var(--site-primary-color)"
                  size={18}
                />
              </a>
            </div>
            <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
              <FooterList
                footerClass="footer-list"
                titleClass={"site-title site-title-medium"}
                title={"CONTACTS"}
                childElement={
                  <>
                    <div>
                      <IoLocationSharp
                        color="var(--site-primary-color)"
                        size={21}
                      />

                      <span>New York, USA</span>
                    </div>
                    <div>
                      <MdEmail color="var(--site-primary-color)" size={21} />

                      <span>no-reply@wpmotif.com</span>
                    </div>
                    <div>
                      <FaPhoneAlt color="var(--site-primary-color)" size={21} />

                      <span>+123 456 780</span>
                    </div>
                  </>
                }
              />
            </div>
            {footerList &&
              footerList.map(({ title, list }, index) => {
                return (
                  <div
                    key={`${title}-${index}`}
                    className="column column-3 column-sm-6 column-xs-12 mb-xs-30"
                  >
                    <FooterList
                      footerClass="footer-list"
                      titleClass={"site-title site-title-medium"}
                      title={title}
                      childElement={
                        <ul>
                          {list.map(({ text, link }, idx) => {
                            return (
                              <ListItem
                                key={`${text}-${idx}`}
                                listClass={"list-item"}
                                link={link}
                                text={text}
                              />
                            )
                          })}
                        </ul>
                      }
                    />
                  </div>
                )
              })}
          </div>
          <div className="footer-bottom">
            <div className="column-row">
              <div className="column column-6">
                <Link to="/">Terms of use</Link>
                <Link to="/">Privacy </Link>
                <Link to="/">Environmental Policy </Link>
              </div>
              <div className="column column-6">
                <p>
                  Copyright © {new Date().getFullYear()} by Valour. All Rights
                  Reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FooterStyle>
  )
}

export default Footer

import React from "react"
import FooterStyle from "./footer.style"
import FooterList from "../../../common/components/footer-list"
import ListItem from "../../../common/components/list-item"
import { FaHandHoldingHeart } from "react-icons/fa"
import { graphql, Link, useStaticQuery } from "gatsby"
import { IoLocationSharp } from "react-icons/io5"
import { MdEmail } from "react-icons/md"
import { FaPhoneAlt } from "react-icons/fa"
import FooterLogo from "../../../common/assets/images/charity/header/logo.webp"

function Footer() {

  const data = useStaticQuery(graphql`
    query charityFooter {
  allCharityJson {
    edges {
      node {
        charityFooterList {
          list {
            link
            text
          }
          title
        }
      }
    }
  }
}
    `);

    const {charityFooterList} = data.allCharityJson.edges[0].node;

  return (
    <FooterStyle>
      <div className="site-section site-footer-section">
        <div className="wrapper">
          <div className="column-row mb-50">
            <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
              <div className="footer-branding mb-30">
                <Link to="/" className="brand-logo">
                  <img src={FooterLogo} alt="Hosting"></img>
                </Link>
              </div>
              <p className="mb-30">
                We're curious, passionate, and committed to helping nonprofits
                learn and grow. Donate now !
              </p>
              <Link
                href="#"
                className="button button-rounded-medium button-outline"
                aria-label="Donate Now"
              >
                <span>Donate Now</span>
                <FaHandHoldingHeart
                  color="var(--site-primary-color)"
                  size={18}
                />
              </Link>
            </div>
            <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
              <FooterList
                footerClass="footer-list"
                titleClass={"site-title site-title-medium mb-20"}
                title={"Contact"}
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
            {charityFooterList &&
              charityFooterList.map(({ title, list }, index) => {
                return (
                  <div
                    key={`${title}-${index}`}
                    className="column column-3 column-sm-6 column-xs-12 mb-xs-30"
                  >
                    <FooterList
                      footerClass="footer-list"
                      titleClass={"site-title site-title-medium mb-20"}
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
            <div className="footer-bottom-left">
              <Link to="/">Terms of use</Link>
              <Link to="/">Privacy Environmental Policy</Link>
            </div>
            <div className="footer-bottom-right">
              <p>
                Copyright © {new Date().getFullYear()} by Valour. All Rights
                Reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </FooterStyle>
  )
}

export default Footer

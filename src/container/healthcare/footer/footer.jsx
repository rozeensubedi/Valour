import React from "react"
import FooterStyleWrapper from "./footer.style.js"
import { IoLocationOutline } from "react-icons/io5"
import { CiMail } from "react-icons/ci"
import { FiPhone } from "react-icons/fi"
import { IoIosArrowForward } from "react-icons/io"
import { SlCalender } from "react-icons/sl"
import { data } from "../../../common/data/healthcare/index.js"
import LogoImg from "../../../common/assets/images/healthcare/header/healthcare-logo.webp"
import { Link } from "gatsby"

function Footer() {
  const { navbar, blogs, socialLinks } = data

  return (
    <FooterStyleWrapper>
      <div className="site-footer-section">
        <div className="wrapper">
          <div className="column-row mb-20">
            <div className="column column-4 column-md-6 column-sm-6 column-xs-12">
              <div className="footer-section-content">
                <img className="mb-20" src={LogoImg} alt="Footer Logo"></img>
                <p className="footer-content-paragraph">
                  Subscribe to out newsletter today to receive latest news
                  administrate cost effective for tactical data.
                </p>
                <ul>
                  <li>
                    <IoLocationOutline color={"#04CE78"} />
                    2478 Street City Ohio 90255
                  </li>
                  <li>
                    <CiMail color={"#04CE78"} />
                    info@mediax.com
                  </li>
                  <li>
                    <FiPhone color={"#04CE78"} />
                    +(402) 763 282 46
                  </li>
                </ul>
              </div>
            </div>
            <div className="column column-2 column-md-6 column-sm-6 column-xs-12">
              <div className="links-wrapper">
                <h3 className="site-title site-title-medium">Quick Links</h3>
                <ul>
                  {navbar.map(({ title, link }, index) => {
                    return (
                      <li key={`navItem-${index}`}>
                        {" "}
                        <IoIosArrowForward />
                        {title}
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
            <div className="column column-2 column-md-6 column-sm-6 column-xs-12">
              <div className="links-wrapper">
                <h3 className="site-title site-title-medium">
                  Popular Service
                </h3>
                <ul>
                  <li>
                    <IoIosArrowForward /> CArdiology Care
                  </li>
                  <li>
                    <IoIosArrowForward /> CArdiology Care
                  </li>
                  <li>
                    <IoIosArrowForward /> CArdiology Care
                  </li>
                  <li>
                    <IoIosArrowForward /> CArdiology Care
                  </li>
                </ul>
              </div>
            </div>
            <div className="column column-4 column-md-6 column-sm-6 column-xs-12">
              <div className="recent-posts">
                <h3 className="site-title site-title-medium">Recent Posts</h3>
                {blogs.map(
                  (
                    { title, link, date, author, tags, image, content },
                    index
                  ) => {
                    if (index < 2) {
                      return (
                        <div
                          key={`footerblog-${index}`}
                          className="post-wrapper"
                        >
                          <a href={link}>
                            {" "}
                            <img src={image} alt="footer blog item" />
                          </a>
                          <div className="post-title-wrapper">
                            <h4>
                              <a href={link}>{title}</a>
                            </h4>
                            <p className="post-date">
                              <SlCalender color={"#04CE78"} />
                              {date}
                            </p>
                          </div>
                        </div>
                      )
                    }
                    else return <></>;
                  }
                )}
              </div>
            </div>
          </div>
          <div className="column-row">
            <div className="column column-12">
              <div className="footer-bottom-area">
                <p>
                  Copyright 2024 <strong>Mediax</strong>. All Rights Reserved.
                </p>
                <ul className="social-links-wrapper">
                  {socialLinks.map(({ link, icon }, index) => {
                    return (
                      <li key={`socialLinkFooter-${index}`}>
                        <a href={link}>{icon}</a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FooterStyleWrapper>
  )
}

export default Footer

import React from "react"
import FooterStyleWrapper from "./footer.style.js"
import FirstBlogImage from "../../../common/assets/images/healthcare/blog/blog-img-one.jpg"
import { IoLocationOutline } from "react-icons/io5"
import { CiMail } from "react-icons/ci"
import { FiPhone } from "react-icons/fi"
import { IoIosArrowForward } from "react-icons/io"
import { SlCalender } from "react-icons/sl"
import { data } from "../../../common/data/healthcare/index.js"
import { BiLogoSass } from "react-icons/bi"

function Footer() {
  const { navbar, blogs } = data

  return (
    <FooterStyleWrapper>
      <div className="wrapper">
        <div className="column-row">
          <div className="column column-4 column-md-11 column-sm-12">
            <div className="footer-content-wrapper">
              <h2>Mediax</h2>
              <p className="footer-content-paragraph">
                Subscribe to out newsletter today to receive latest news
                administrate cost effective for tactical data.
              </p>
              <p>
                <IoLocationOutline color={"#04CE78"} />
                2478 Street City Ohio 90255
              </p>
              <p>
                <CiMail color={"#04CE78"} />
                info@mediax.com
              </p>
              <p>
                <FiPhone color={"#04CE78"} />
                +(402) 763 282 46
              </p>
            </div>
          </div>
          <div className="column column-2 column-md-11 column-sm-12">
            <div className="links-wrapper">
              <h3>Quick Links</h3>
              <ul>
                {navbar.map(({ title, link }, index) => {
                  return (
                    <li key={`navbarFooter${index}`}>
                      <IoIosArrowForward />
                      <a href={link}>{title}</a>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
          <div className="column column-2 column-md-11 column-sm-12">
            <div className="links-wrapper">
              <h3>Popular Service</h3>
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
          <div className="column column-3 column-md-11 column-sm-12">
            <div className="recent-posts">
              <h3>Recent Posts</h3>
              {blogs.map(({title, link, date,image}, index) => {
               if(index < 2){
                return (
                  <div className="post-wrapper">
                    <a href={link}><img src={image} alt="image" /></a>
                    <div className="post-title-wrapper">
                      <h4><a href={link}>{title}</a></h4>
                      <p className="post-date">
                        <SlCalender color={"#04CE78"} />
                        {date}
                      </p>
                    </div>
                  </div>
                )
               }
              })}
           
            </div>
          </div>
        </div>
      </div>
      <div className="footer-two">
        <div className="wrapper">
          <p>
            Copyright 2024 <a href="#">Mediax</a>. All Rights Reserved.
          </p>
          <ul className="social-links-wrapper">
            <li>Facebook</li>
            <li>Facebook</li>
            <li>Facebook</li>
          </ul>
        </div>
      </div>
    </FooterStyleWrapper>
  )
}

export default Footer

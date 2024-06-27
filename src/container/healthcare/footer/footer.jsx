import React from "react"
import FooterStyleWrapper from "./footer.style.js"

function Footer() {
  return (
    <FooterStyleWrapper>
      <div className="wrapper">
        <div className="column-row">
          <div className="column column-4">
            <div className="footer-content-wrapper">
              <h2>Mediax</h2>
              <p className="footer-content-paragraph">
                Subscribe to out newsletter today to receive latest news
                administrate cost effective for tactical data.
              </p>
              <p>Icon 2478 Street City Ohio 90255</p>
              <p>Icon info@mediax.com</p>
              <p>Icon +(402) 763 282 46</p>
            </div>
          </div>
          <div className="column column-2">
            <div className="links-wrapper">
              <h3>Quick Links</h3>
              <ul>
                <li> About Us</li>
                <li> Our Services</li>
                <li> Our Team</li>
                <li> Latest Blog</li>
                <li> Appointments</li>
                <li> Help & FAQs</li>
              </ul>
            </div>
          </div>
         <div className="column column-2">
         <div className="links-wrapper">
            <h3>Popular Service</h3>
            <ul>
              <li> CArdiology Care</li>
              <li> Urgent Care</li>
              <li> Orthopedic Care</li>
            </ul>
          </div>
         </div>
          <div className="column column-4">
          <div className="recent-posts">
            <h3>Recent Posts</h3>
            <div className="post-wrapper">
              <img src="" alt="image" />
              <div className="post-title-wrapper">
                <h4>How Business Is Taking Over And</h4>
                <div className="post-date">December 7, 2023</div>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </FooterStyleWrapper>
  )
}

export default Footer

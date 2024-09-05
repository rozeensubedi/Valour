import React from "react"
import { FooterStylingWrapper } from "./footer.style"
import ContactUsForm from "./contact-us/contact-us-form"
import ContactUsInfo from "./contact-us/contact-us-info"
import { graphql, useStaticQuery } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

function Footer() {
  const data = useStaticQuery(graphql`
    query agencyFooter {
      allAgencyJson {
        edges {
          node {
            agencyNavbar {
              image {
                childImageSharp {
                  gatsbyImageData
                }
              }
              navItems {
                link
                title
              }
            }
          }
        }
      }
    }
  `)

  const { agencyNavbar } = data.allAgencyJson.edges[0].node
  const logoImage = getImage(agencyNavbar.image.childImageSharp)

  return (
    <FooterStylingWrapper>
      <footer className="site-footer-section">
        <div className="site-footer-area footer-top-area">
          <div className="wrapper">
            <div className="column-row">
              <ContactUsForm />
              <ContactUsInfo />
            </div>
          </div>
        </div>
        <div className="site-footer-area footer-bottom-area">
          <div className="wrapper">
            <div className="footer-logo">
              {/* <GatsbyImage image={logoImage} alt="Agency" /> */}
              <img src={logoImage.images.fallback.src} alt="Agency" />
            </div>
            <div className="footer-bottom">
              <ul className="reset-list-style site-footer-nav">
                {agencyNavbar &&
                  agencyNavbar.navItems.map(({ link, title }, index) => {
                    return (
                      <li key={`${title}-${index}`}>
                        <a href={link}>{title}</a>
                      </li>
                    )
                  })}
              </ul>
              <div className="footer-copyright-area">
                Copyright © <a href="#">Valour</a> {new Date().getFullYear()}.
                All rights reserved.
              </div>
            </div>
          </div>
        </div>
      </footer>
    </FooterStylingWrapper>
  )
}

export default Footer

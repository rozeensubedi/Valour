import React, { useEffect, useState } from "react"
import FooterList from "../../../common/components/footer-list"
import FooterStyleWrapper from "./footer.style"
import { graphql, Link, useStaticQuery } from "gatsby"
import footerLogo from "../../../common/assets/images/hosting/header/hosting-logo-color.webp"
import FooterForm from "./footer-form/footer-form"
import { getImage } from "gatsby-plugin-image"
import { socialIcons } from "../../../common/data/social-icons"

function Footer() {
  const [hostingLinks, setHostingLinks] = useState([])

  const data = useStaticQuery(graphql`
    query HostingFooterItemList {
      allHostingJson {
        edges {
          node {
            hostingNavItems {
              link
              subMenu {
                description
                imageVariable
                link
                title
              }
              subMenuType
              text
            }
            hostingFooterAcceptedPayments {
              childImageSharp {
                gatsbyImageData
              }
            }
            hostingSocialLinks {
              link
              name
            }
          }
        }
      }
    }
  `)

  const { hostingNavItems, hostingFooterAcceptedPayments, hostingSocialLinks } =
    data.allHostingJson.edges[0].node
  useEffect(() => {
    let subMenu = []
    hostingNavItems.forEach((element, index) => {
      if (element.text === "Hosting") {
        subMenu = element.subMenu
      }
    })
    setHostingLinks(subMenu)
  }, [hostingNavItems])
  return (
    <FooterStyleWrapper>
      <div className="site-footer-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4 column-sm-6 column-xs-12 mb-sm-40">
              <div className="footer-branding">
                <Link to="/" className="brand-logo">
                  <img src={footerLogo} alt="Hosting"></img>
                </Link>
              </div>
            </div>
            <FooterList
              footerClass="column column-2 column-sm-6 column-xs-12 mb-sm-40"
              titleClass="site-title site-title-medium"
              title={"Hosting"}
              childElement={
                <ul className="footer-list-items">
                  {hostingLinks &&
                    hostingLinks.map(({ title, link }, index) => {
                      return (
                        <li key={`hostingLinks${index}`}>
                          <Link to={link}>{title}</Link>
                        </li>
                      )
                    })}
                </ul>
              }
            />
            <FooterList
              footerClass="column column-2 column-sm-6 column-xs-12 mb-sm-40"
              titleClass="site-title site-title-medium"
              title={"Company"}
              childElement={
                <ul className="footer-list-items">
                  {hostingNavItems &&
                    hostingNavItems.map(({ link, text }, index) => {
                      return (
                        <li key={`footerListhostingNavItems${index}`}>
                          <Link to={link}>{text}</Link>
                        </li>
                      )
                    })}
                </ul>
              }
            />
            <div className="column column-4 column-sm-6 column-xs-12">
              <h2 className="site-title site-title-medium">Newsletter</h2>
              <p>
                Signup for our newsletter to get the latest news in your inbox.
              </p>
              <FooterForm />
              <p>Your email is safe with us. We don't spam.</p>
              <div className="social-link-wrapper">
                <h3 className="site-title site-title-small">Follow Us on</h3>
                <div className="social-links">
                  {hostingSocialLinks &&
                    hostingSocialLinks.map(({ name, link }, index) => {
                      const Icon = socialIcons[name.toLowerCase()]
                      return (
                        <a
                          key={`${link}-${index}`}
                          href={link}
                          aria-label="social-icon"
                        >
                          {Icon()}
                        </a>
                      )
                    })}
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="column-row">
              <div className="column column-6 column-xs-12">
                <p>
                  Copyright {new Date().getFullYear()}, All Rights Reserved by
                  Valour
                </p>
              </div>
              <div className="column column-6 column-xs-12">
                <div className="site-payment-gateway">
                  <span>We Accept</span>
                  {hostingFooterAcceptedPayments &&
                    hostingFooterAcceptedPayments.map((item, index) => {
                      const newImage = getImage(item.childImageSharp)
                      return (
                        <Link
                          key={`hostingFooterAcceptedPayments${index}`}
                          to="/"
                        >
                          {/* <GatsbyImage
                            image={newImage}
                            alt={`Accepted Payment ${index + 1}`}
                            loading="lazy"
                          /> */}
                          <img
                            src={newImage.images.fallback.src}
                            alt={`Accepted Payment ${index + 1}`}
                            loading="lazy"
                          />
                        </Link>
                      )
                    })}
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

import React, { useState } from "react"
import FooterStyle from "./footer.style"
import FooterList from "../../../common/components/footer-list"
import ListItem from "../../../common/components/list-item"
import AccordianItem from "../../../common/components/faq-item"
import FooterLogoImg from "../../../common/assets/images/travel/header/logo.webp"
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md"
import { graphql, Link, useStaticQuery } from "gatsby"
import { socialIcons } from "../../../common/data/social-icons"

function Footer() {
  const data = useStaticQuery(graphql`
    query travelFooter {
      allTravelJson {
        edges {
          node {
            travelFooterList {
              contentItems {
                link
                text
              }
              title
            }
            travelSocialLinks {
              link
              text
            }
          }
        }
      }
    }
  `)

  const { travelFooterList, travelSocialLinks } =
    data.allTravelJson.edges[0].node

  const [panel, setPanel] = useState("panel1")
  return (
    <FooterStyle>
      <div className="acrd-wrapper">
        {travelFooterList &&
          travelFooterList.map(({ title, contentItems }, index) => {
            return (
              <div key={`${title}-${index}`} className="acrd-container">
                <div className="acrd">
                  <AccordianItem
                    expanded={panel}
                    closingIcon={<MdKeyboardArrowDown size={25} />}
                    openingIcon={<MdKeyboardArrowUp size={25} />}
                    titleClass={"site-title site-title-medium"}
                    handleChange={() => {
                      setPanel(`panel${index}`)
                    }}
                    panel={`panel${index}`}
                    title={title}
                    content={
                      <ul>
                        {contentItems &&
                          contentItems.map(({ text, link }, itemIndex) => {     
                            return (     
                              <ListItem
                              key={`${text}-${itemIndex}`}
                                listClass={"acrd-list-item"}
                                link={link}
                                text={text}
                              />
                            )
                          })}
                      </ul>
                    }
                  />
                </div>
              </div>
            )
          })}
      </div>

      <div className="site-section site-footer-section">
        <div className="wrapper">
          <div className="column-row mb-50">
            {travelFooterList &&
              travelFooterList.map(({ title, contentItems }, index) => {
                return (
                  <div key={`${title}-${index}`} className="column column-2">
                    <div className="detail-rowcolumn">
                      <FooterList
                        className="footer-list"
                        titleClass={"site-title site-title-medium"}
                        title={title}
                        childElement={
                          <ul>
                            {" "}
                            {contentItems &&
                              contentItems.map(({ text, link }, itemIndex) => {
                                return (
                                  <ListItem
                                  key={`${text}-${itemIndex}`}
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
                  </div>
                )
              })}

            <div className="column column-4 column-md-12 column-sm-12">
              <div className="footer-list-second">
                <h2 className="site-title site-title-medium">
                  Keep Up to Date with the Most Important News
                </h2>
                <div className="social-links-wrapper">
                  {travelSocialLinks &&
                    travelSocialLinks.map(({ link, text }, index) => {
                      const Icon = socialIcons[text.toLowerCase()]
                      return (
                        <a
                          key={`${link}-${index}`}      //unique key
                          href={link}
                          aria-label={`Follow us on social ${index}`} // Provide context about what the link is for
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Icon />
                        </a>
                      )
                    })}
                </div>
              </div>
            </div>
          </div>

          <div className="footer-bottom-content">
            <div className="footer-bottom-details">
              <div className=" column-row">
                <div className="column column-4 column-sm-12 mb-40">
                  <div className="footer-branding mb-20">
                    <Link to="/" className="brand-logo">
                      <img src={FooterLogoImg} alt="Hotel"></img>
                    </Link>
                  </div>
                </div>
                <div className="column column-8 column-sm-12">
                  <div className="footer-bottom-area">
                    <p>
                      © {new Date().getFullYear()} Valour. All Rights Reserved.
                    </p>
                    <Link to="/">Terms of Use</Link>

                    <Link to="/">Privacy Policy</Link>
                    <Link to="/">Buy Now</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FooterStyle>
  )
}

export default Footer

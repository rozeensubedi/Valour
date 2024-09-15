import React from "react"
import FooterStyle from "./footer.style"
import FooterList from "../../../common/components/footer-list"
import ListItem from "../../../common/components/list-item"
import { graphql, Link, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function Footer() {
  const data = useStaticQuery(graphql`
    query cryptoFooter {
      allCryptoJson {
        edges {
          node {
            cryptoLogoImage {
              childImageSharp {
                gatsbyImageData
              }
            }
            cryptoFooterList {
              content {
                link
                text
              }
              title
            }
          }
        }
      }
    }
  `)

  const {cryptoLogoImage, cryptoFooterList} = data.allCryptoJson.edges[0].node;
  const cryptoLogo = getImage(cryptoLogoImage.childImageSharp);

  return (
    <FooterStyle>
      <div className="site-section site-footer-section">
        <div className="wrapper">
          <div className="column-row mb-40">
            <div className="column column-6 column-sm-6 column-xs-12 mb-sm-30">
              <div className="footer-branding mb-30">
                <Link to="/" className="brand-logo">
                  <img src={cryptoLogo.images.fallback.src} alt="Crypto"></img>
                </Link>
              </div>
              <p>
                Explore NFTs by category, stay updated on the latest drops, and
                follow your favorite collections to experience the world of
                digital assets like never before!
              </p>
              <div className="social-icons"></div>
            </div>
            {cryptoFooterList &&
              cryptoFooterList.map(({ title, content }, index) => {
                return (
                  <div
                    key={`${title}-${index}`}
                    className="column column-2 column-sm-6 column-xs-12 mb-sm-30"
                  >
                    <FooterList
                      className="footer-list"
                      titleClass={"site-title site-title-medium"}
                      title={title}
                      childElement={
                        <ul>
                          {" "}
                          {content &&
                            content.map(({ link, text }, index) => {
                              return (
                                <ListItem
                                  key={`${text}-${index}`}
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
              <div className="column column-8 column-xs-12 mb-xs-20">
                <p>
                  Copyright {new Date().getFullYear()}. All Rights Reserved by
                  Valour
                </p>
              </div>
              <div className="column column-4 column-xs-12">
                <a href="/">Team</a>
                <a href="/">Privacy Policy</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FooterStyle>
  )
}

export default Footer

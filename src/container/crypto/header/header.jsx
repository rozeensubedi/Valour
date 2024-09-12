import React from "react"
import HeaderStyle from "./header.style"
import { graphql, Link, useStaticQuery } from "gatsby"
import BasicModal from "../../../common/components/login-register-form/login-register-form"
import { getImage } from "gatsby-plugin-image"
import SwipeableTemporaryDrawer from "../../../common/components/drawer"

function Header({ navList, logoImage }) {
  const data = useStaticQuery(graphql`
    query CryptoHeader {
      allCryptoJson {
        edges {
          node {
            cryptoLogoImage {
              childImageSharp {
                gatsbyImageData
              }
            }
            cryptoNavList {
              link
              title
            }
          }
        }
      }
    }
  `)

  const {cryptoLogoImage, cryptoNavList} = data.allCryptoJson.edges[0].node;
  const cryptoLogo = getImage(cryptoLogoImage.childImageSharp);

  return (
    <HeaderStyle id="home">
      <div className="site-header site-header-section">
        <div className="wrapper-fluid">
          <div className="site-header-wrapper">
            <div className="header-section header-section-left">
              <div className="header-branding">
                <Link
                  to="/"
                  className="brand-logo"
                  aria-label="Valour Crypto Home"
                >
                  <img
                    src={cryptoLogo.images.fallback.src}
                    alt="Crypto"
                    loading="lazy"
                  />
                </Link>
              </div>
            </div>
            <div className="header-section header-section-middle hide-on-small">
              <ul>
                {cryptoNavList &&
                  cryptoNavList.map(({ link, title }, index) => {
                    return (
                      <li key={`${title}-${index}`}>
                        <a href={link}>{title}</a>
                      </li>
                    )
                  })}
              </ul>
            </div>
            <div className="header-section header-section-right">
              <BasicModal
                buttonClass={"button-small button-rounded-small hide-on-small"}
              />
              <SwipeableTemporaryDrawer>
                <ul className="drawer-list">
                  {cryptoNavList &&
                    cryptoNavList.map(({ title, link }, index) => {
                      return (
                        <li key={`${title}-${index}`}>
                          <a href={link} aria-label={title}>
                            {title}
                          </a>
                        </li>
                      )
                    })}
                </ul>
              </SwipeableTemporaryDrawer>
            </div>
          </div>
        </div>
      </div>
    </HeaderStyle>
  )
}

export default Header

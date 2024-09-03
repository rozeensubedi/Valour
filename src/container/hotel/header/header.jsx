import React from "react"
import HeaderStyle from "./header.style"
import LogoImg from "../../../common/assets/images/hotel/header/logo.webp"
import SwipeableTemporaryDrawer from "../../../common/components/drawer"
import { graphql, Link, useStaticQuery } from "gatsby"

function Header() {
  const data = useStaticQuery(graphql`
    query hotelHeader {
      allHotelJson {
        edges {
          node {
            hotelNumber
            hotelNavbarItems {
              link
              title
            }
          }
        }
      }
    }
  `)

  const { hotelNumber, hotelNavbarItems } = data.allHotelJson.edges[0].node

  return (
    <HeaderStyle>
      <div className="site-header site-header-section">
        <div className="wrapper-fluid ">
          <div className="site-header-wrapper">
            <div className="header-section header-section-left">
              <div className="header-offcanvas-nav">
                <SwipeableTemporaryDrawer offsetDirection="left">
                  <ul className="drawer-list">
                    {hotelNavbarItems &&
                      hotelNavbarItems.map(({ title, link }, index) => {
                        return (
                          <li key={`${title}-${index}`}>
                            <Link to={link} aria-label="Home">
                              {title}
                            </Link>
                          </li>
                        )
                      })}
                  </ul>
                </SwipeableTemporaryDrawer>
              </div>
              <ul className="menu-items hide-on-small">
                {hotelNavbarItems &&
                  hotelNavbarItems.map(({ title, link }, index) => {
                    return (
                      <li key={`${title}-${index}`}>
                        <Link to={link} aria-label="Home">
                          {title}
                        </Link>
                      </li>
                    )
                  })}
              </ul>
            </div>
            <div className="header-section header-section-middle">
              <div className="header-branding">
                <Link
                  to="/"
                  className="brand-logo"
                  aria-label="Valour Hotel Home"
                >
                  <img src={LogoImg} alt="Hotel Logo" loading="lazy" />
                </Link>
              </div>
            </div>
            <div className="header-section header-section-right">
              <ul>
                <li className="hide-on-small">Tel:{hotelNumber}</li>
                <li>
                  <Link to="/" className="button">
                    Book now
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </HeaderStyle>
  )
}

export default Header

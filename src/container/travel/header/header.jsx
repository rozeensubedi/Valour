import React from "react"
import LogoImg from "../../../common/assets/images/travel/header/logo.webp"
import HeaderStyle from "./header.style"
import { graphql, Link, useStaticQuery } from "gatsby"
import SwipeableTemporaryDrawer from "../../../common/components/drawer.jsx"
import { socialIcons } from "../../../common/data/social-icons.js"

function Header() {
  const data = useStaticQuery(graphql`
    query travelHeader {
    allTravelJson {
    edges {
      node {
        travelNavLinks {
          link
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

  const {travelNavLinks, travelSocialLinks} = data.allTravelJson.edges[0].node;

  return (
    <HeaderStyle>
      <div className="site-header site-header-section">
        <div className="wrapper-fluid">
          <div className="site-header-wrapper">
            <div className="header-section header-section-left">
              <Link
                to="/"
                className="brand-logo"
                aria-label="Valour Travel Home"
              ></Link>
              <img src={LogoImg} alt="Site Logo" />
            </div>
            <div className="header-section header-section-middle hide-on-small">
              <ul>
                {travelNavLinks &&
                  travelNavLinks.map(({ title, link }, index) => {
                    return (
                      <li key={`${title}-${index}`}>
                        <Link to={link}>{title}</Link>
                      </li>
                    )
                  })}
              </ul>
            </div>
            <div className="header-section header-section-right">
              <ul className="hide-on-small">
                {travelSocialLinks &&
                  travelSocialLinks.map(({ link, text }, index) => {
                    const Icon = socialIcons[text.toLowerCase()];
                    return (
                      <li key={`${text}-${index}`}>
                        <a href={link} aria-label="social-link">
                          {<Icon/>}
                        </a>
                      </li>
                    )
                  })}
              </ul>
              {/* Offcanvas */}
              <SwipeableTemporaryDrawer>
                <ul className="drawer-list">
                  {travelNavLinks &&
                    travelNavLinks.map(({ title, link }, index) => {
                      return (
                        <li key={`title-${index}`} className="sub-nav-item">
                        <Link to={link}>{title}</Link>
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

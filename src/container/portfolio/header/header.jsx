import React from "react"
import { graphql, Link, useStaticQuery } from "gatsby"
import HeaderStyle from "./header.style"
import LogoImg from "../../../common/assets/images/portfolio/header/logo.webp"
import SwipeableTemporaryDrawer from "../../../common/components/drawer"

function Header() {
  const data = useStaticQuery(graphql`
    query portfolioHeader {
      allPortfolioJson {
        edges {
          node {
            portfolioNavList {
              link
              title
            }
          }
        }
      }
    }
  `)

  const { portfolioNavList } = data.allPortfolioJson.edges[0].node

  return (
    <HeaderStyle>
      <div className="site-header-section">
        <div className="wrapper-fluid">
          <div className="site-header-wrapper">
            <div className="header-section header-section-left">
              <div className="header-branding">
                <Link
                  to="/"
                  className="brand-logo"
                  aria-label="Valour Portfolio Home"
                >
                  <img src={LogoImg} alt="Portfolio Logo" />
                </Link>
              </div>
            </div>
            <div className="header-section header-section-middle hide-on-small">
              <ul>
                {portfolioNavList &&
                  portfolioNavList.map(({ link, title }, index) => {
                    return (
                      <li key={`${title}-${index}`}>
                        <Link to={link} aria-label={`Navigate to ${title}`}>{title}</Link>
                      </li>
                    )
                  })}
              </ul>
            </div>
            <div className="header-section header-section-right">
              <Link
                to="#contact"
                className="button button-rounded-medium hide-on-small"
              >
                Hire me!
              </Link>
              <SwipeableTemporaryDrawer>
                <ul className="drawer-list">
                  {portfolioNavList &&
                    portfolioNavList.map(({ title, link }, index) => {
                      return (
                        <li className="drawer-nav-item" key={`${title}-${index}`}>
                          <a href={link} aria-label={`Go to ${title}`} rel="noopener noreferrer">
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

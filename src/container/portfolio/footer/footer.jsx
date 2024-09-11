import React from "react"
import FooterStyle from "./footer.style"
import footerLogo from "../../../common/assets/images/portfolio/header/logo.webp"
import { graphql, Link, useStaticQuery } from "gatsby"

function Footer() {
  const data = useStaticQuery(graphql`
    query portfolioFooter {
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
    <FooterStyle>
      <div className="site-section site-footer-section">
        <div className="wrapper">
          <div className="footer-branding">
            <Link to="/" className="brand-logo">
              <img src={footerLogo} alt="Hosting"></img>
            </Link>
            <div className="footer-menu mb-30">
              {portfolioNavList &&
                portfolioNavList.map(({ link, title }, index) => {
                  return <Link key={`${title}-${index}`} to={link}>{title}</Link>
                })}
            </div>
            <div className="footer-bottom">
              <p>
                © 2024 All Rights Reserved by <a href="/">Valour</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </FooterStyle>
  )
}

export default Footer

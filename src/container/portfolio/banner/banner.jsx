import React from "react"
import BannerStyle from "./banner.style"
import InputImagePortrait from "../../../../src/common/assets/images/placeholder-portrait.webp"
import { PiDownloadSimple } from "react-icons/pi"

import { graphql, Link, useStaticQuery } from "gatsby"
import { socialIcons } from "../../../common/data/social-icons"

function Banner() {
  const data = useStaticQuery(graphql`
    query portfolioBanner {
      allPortfolioJson {
        edges {
          node {
            portfolioSocialLinks {
              link
              title
            }
          }
        }
      }
    }
  `)

  const { portfolioSocialLinks } = data.allPortfolioJson.edges[0].node

  return (
    <BannerStyle>
      <div className="site-section site-banner-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-50">
              <header className="section-header">
                <div className="banner-sub-title">I am Thomas</div>
                <h2 className="site-title site-title-large">
                  Web Developer + UX Designer
                </h2>
                <div className="section-subtitle">
                  I break down complex user experience problems to create
                  integrity focussed solutions that connect billions of people
                </div>
              </header>
              <div className="banner-icons">
                <ul>
                  <li>
                    <Link
                      to="/"
                      className="button button-rounded-big"
                      aria-label="Download my CV"
                    >
                      Download CV
                      <PiDownloadSimple size={18} />
                    </Link>
                  </li>
                  {portfolioSocialLinks &&
                    portfolioSocialLinks.map(({ link, title }, index) => {
                      const Icon = socialIcons[title]
                      return (
                        <li key={`${title}-${index}`}>
                          <a
                            href={link}
                            className="social-icons"
                            aria-label={`Follow me on ${title}`}
                            rel="noopener noreferrer"
                          >
                            {Icon && <Icon />}
                          </a>
                        </li>
                      )
                    })}
                </ul>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <div className="banner-content-image">
                <img src={InputImagePortrait} alt="Web Developer Banner" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </BannerStyle>
  )
}

export default Banner

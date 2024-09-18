import React from "react"
import AboutMeStyle from "./about-me.style"
import { MdArrowOutward } from "react-icons/md"
import InputImagePortrait from "../../../../src/common/assets/images/placeholder-portrait.webp"
import { graphql, Link, useStaticQuery } from "gatsby"

function AboutMe() {
  const data = useStaticQuery(graphql`
   query portfolioAboutMe {
  allPortfolioJson {
    edges {
      node {
        portfolioAboutMe {
          number
          text
        }
      }
    }
  }
}
  `)

  const { portfolioAboutMe } = data.allPortfolioJson.edges[0].node

  return (
    <AboutMeStyle>
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-sm-12 mb-sm-30">
              <div className="about-content-image">
                <img src={InputImagePortrait} alt="Mark Henry, Product Designer" loading="lazy"/>
                <div className="experince-year-detail">
                  <span className="experince-year-number">14+</span>
                  <span className="experince-year-title">
                    Years of experience
                  </span>
                </div>
              </div>
            </div>
            <div className="column column-6 column-sm-12">
              <header className="section-header">
                <span className="sub-title">Hello I'm</span>
                <h2 className="site-title site-title-big">
                  Mark Henry, Product Designer
                </h2>
                <div className="section-subtitle">
                  That is where I come in. A lover of words, a wrangler of copy.
                  Here to create copy that not only reflects who you are and
                  what you stand for, but words that truly land with those that
                  read them, calling your audience in and making them .
                </div>
              </header>
              <ul className="about-feature-list mb-40">
                {portfolioAboutMe &&
                  portfolioAboutMe.map(({ number, text }, index) => {
                    return (
                      <li key={`${text}-${index}`}>
                        <span className="about-number">{number}</span>
                        <span className="about-title">{text}</span>
                      </li>
                    )
                  })}
              </ul>
              <Link to="/" className="button button-big button-rounded-medium" aria-label="Download my resume">
                Download My Resume
                <MdArrowOutward size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AboutMeStyle>
  )
}

export default AboutMe

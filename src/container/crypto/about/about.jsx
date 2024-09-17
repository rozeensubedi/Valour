import React from "react"
import AboutStyle from "./about.style"
import { FaSquare } from "react-icons/fa"
import ShapeRight from "../shape-right/shape-right"
import { graphql, Link, useStaticQuery } from "gatsby"
import InputImageSquare from "../../../common/assets/images/placeholder-square.webp";

function About() {
  const data = useStaticQuery(graphql`
    query cryptoAbout {
      allCryptoJson {
        edges {
          node {
            cryptoAboutItems
          }
        }
      }
    }
  `)

  const { cryptoAboutItems } = data.allCryptoJson.edges[0].node

  return (
    <AboutStyle>
      <div className="site-section site-about-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-6 column-md-12 column-sm-12 mb-md-40 mb-sm-40">
              <div className="about-image-content">
                <img
                  src={InputImageSquare}
                  alt="Cryptoland Theme Overview"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="column column-6 column-md-12 column-sm-12">
              <header className="section-header">
                <span className="sub-title">About us</span>
                <h2 className="site-title site-title-big">
                  ValourCrypto: The Ultimate Theme for Your ICO
                </h2>
                <div className="section-subtitle">
                  ValourCrypto is dedicated to promoting financial freedom. We
                  enable global participation in Bitcoin’s decentralized,
                  permissionless network, fighting against financial exclusion.
                </div>
              </header>
              <div className="about-feature-list mb-30">
                <ul>
                  {cryptoAboutItems &&
                    cryptoAboutItems.map((item, index) => {
                      return (
                        <li key={`${item}-${index}`}>
                          <FaSquare
                            size={15}
                            color="var(--site-primary-color)"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      )
                    })}
                </ul>
              </div>
              <Link to="/" className="button button-rounded-small">
                Let's Start
              </Link>
            </div>
          </div>
        </div>
        <ShapeRight />
      </div>
    </AboutStyle>
  )
}

export default About

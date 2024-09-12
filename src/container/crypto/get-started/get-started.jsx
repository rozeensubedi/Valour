import React from "react"
import GetStartedStyling from "./get-started.style"
import { FiUserPlus } from "react-icons/fi"
import GSContainerOne from "./gs-container-one/gs-container-one"
import StartedContentInfo from "./started-content-info/started-content-info"
import ShapeLeft from "../shape-left/shape-left"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function GetStarted() {
  const data = useStaticQuery(graphql`
    query cryptoGetStarted {
      allCryptoJson {
        edges {
          node {
            cryptoGetStartedSteps {
              content
              title
              image {
                childImageSharp {
                  gatsbyImageData
                }
              }
            }
          }
        }
      }
    }
  `)

  const {cryptoGetStartedSteps} = data.allCryptoJson.edges[0].node;

  return (
    <GetStartedStyling>
      <div className="site-section site-started-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Get Started</span>
            <h2 className="site-title site-title-big ">
              Simple Steps to Begin
            </h2>
            <div className="section-subtitle">
              Ready to dive into Valour Crypto? It’s quick and easy to start.
              Follow these simple steps to get up and running in just minutes.
            </div>
          </header>
          <div className="started-section-content">
            <div className="column-row">
              <div className="column column-3 column-md-4 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
                <GSContainerOne
                  icon={
                    <FiUserPlus size={50} color="var(--site-primary-color)" />
                  }
                  title="Create Account"
                  content="Create your account today to unlock a world of possibilities in the
                          cryptocurrency and decentralized finance space."
                  btnContent="Signup"
                  link="/"
                />
              </div>
              {cryptoGetStartedSteps &&
                cryptoGetStartedSteps.map(({ image, title, content }, index) => {
                  const newImage = getImage(image.childImageSharp);
                  return (
                    <div key={`${title}-${index}`} className="column column-3 column-md-4 column-sm-6 column-xs-12 mb-md-30 mb-sm-30">
                      <StartedContentInfo
                        image={newImage}
                        title={title}
                        content={content}
                      />
                    </div>
                  )
                })}
            </div>
          </div>
        </div>
        <ShapeLeft />
      </div>
    </GetStartedStyling>
  )
}

export default GetStarted

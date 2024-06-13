import React from "react"
import { FeaturedStyle } from "./featured.style"
import featuredImageTwo from "../../../common/assets/images/agency/featured/featured.jpg"

function Featured({ featureList }) {
  return (
    <FeaturedStyle>
      <div id="features" className="site-section site-featured-section">
        <div className="wrapper">
          <header className="text-center mb-50">
            <span className="sub-title">BEST Featured</span>
            <h2 className="site-title site-title-big">Our Best Featured</h2>
          </header>
          <div className="column-row">
            <div className="column column-8 column-md-12 column-sm-12">
              <div className="featured-left-content">
                <div className="column-row">
                  {featureList.map(({ img, title, content }, index) => {
                    return (
                      <div
                        key={`${title}-${index}`}
                        className="column column-6 column-xs-12"
                      >
                        <div className="featured-content-info">
                          <div className="featured-icons  mb-30">
                            <img src={img} alt={title} />
                          </div>
                          <h3 className="site-title site-title-medium">
                            {title}
                          </h3>
                          <p>{content}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
            <div className="column column-4 column-md-6 column-sm-12 column-xs-12">
              <div className="featured-right-content">
                <div className="client-section-image">
                  <img src={featuredImageTwo} alt="Featured Image"></img>
                </div>
                <div className="client-info">
                  <h3 className="site-title site-title-big">4200+</h3>
                  <span>Satisfied Clients</span>
                </div>
                <div className="featured-button-area">
                  <div className="featured-button">
                    <button>View All Service</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FeaturedStyle>
  )
}

export default Featured

import React, {memo} from "react"
import { FeaturedStyle } from "./featured.style"
import featuredImageTwo from "../../../common/assets/images/agency/featured/featured.webp"
import FeaturedItem from "./featured-item"

const  Featured = memo(
  ({ featureList }) => {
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
                       <FeaturedItem
                       title={title}
                       img={img}
                       content={content}
                       />
                      )
                    })}
                  </div>
                </div>
              </div>
              <div className="column column-4 column-md-6 column-sm-12 column-xs-12">
                <div className="featured-right-content">
                  <div className="client-section-image">
                    <img src={featuredImageTwo} alt="Satisfied Clients" loading="lazy"/>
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
)

export default Featured

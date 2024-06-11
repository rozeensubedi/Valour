import React from "react"
import { FeaturedStyle } from "./featured.style"
import featuredImage from "../../../common/assets/images/agency/icon/icons.png"
import featuredImageTwo from "../../../common/assets/images/agency/featured/featured.jpg"

function Featured() {
  return (
    <FeaturedStyle>
      <div className="site-section site-featured-section">
        <div className="wrapper">
          <header className="text-center mb-50">
            <span className="sub-title">BEST Featured</span>
            <h2 className="site-title site-title-big">Our Best Featured</h2>
          </header>
          <div className="column-row">
            <div className="column column-8 column-md-12 column-sm-12">
              <div className="featured-left-content">
                <div className="column-row">
                  <div className="column column-6 column-xs-12">
                    <div className="featured-content-info">
                      <div className="featured-icons  mb-30">
                        <img src={featuredImage}></img>
                      </div>
                      <h3 className="site-title site-title-medium">
                        Digital Strategy
                      </h3>
                      <p>
                        Bibendum libero enim donec elementum inc eptos feugiat
                        praesent parturient pote susp endisse. Dapibus eros
                        sapien blandit nibher scelerisque ullamcorper
                      </p>
                    </div>
                  </div>
                  <div className="column column-6 column-xs-12">
                    <div className="featured-content-info">
                      <div className="featured-icons  mb-30">
                        <img src={featuredImage}></img>
                      </div>
                      <h3 className="site-title site-title-medium">
                        Digital Strategy
                      </h3>
                      <p>
                        Bibendum libero enim donec elementum inc eptos feugiat
                        praesent parturient pote susp endisse. Dapibus eros
                        sapien blandit nibher scelerisque ullamcorper
                      </p>
                    </div>
                  </div>
                  <div className="column column-6 column-xs-12">
                    <div className="featured-content-info">
                      <div className="featured-icons  mb-30">
                        <img src={featuredImage}></img>
                      </div>
                      <h3 className="site-title site-title-medium">
                        Digital Strategy
                      </h3>
                      <p>
                        Bibendum libero enim donec elementum inc eptos feugiat
                        praesent parturient pote susp endisse. Dapibus eros
                        sapien blandit nibher scelerisque ullamcorper
                      </p>
                    </div>
                  </div>
                  <div className="column column-6 column-xs-12">
                    <div className="featured-content-info">
                      <div className="featured-icons  mb-30">
                        <img src={featuredImage}></img>
                      </div>
                      <h3 className="site-title site-title-medium">
                        Digital Strategy
                      </h3>
                      <p>
                        Bibendum libero enim donec elementum inc eptos feugiat
                        praesent parturient pote susp endisse. Dapibus eros
                        sapien blandit nibher scelerisque ullamcorper
                      </p>
                    </div>
                  </div>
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
                <div className="featured-button">
                  <button>View All Service</button>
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

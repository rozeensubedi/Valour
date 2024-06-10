import React from "react"
import { FeaturedStyle } from "./featured.style"
import featuredImage from "../../../common/assets/images/agency/icon/icons.png"
import featuredImageTwo from "../../../common/assets/images/agency/featured/featured.jpg"

function Featured() {
  return (
    <FeaturedStyle>
      <div className="site-section site-featured-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-8">
              <div className="featured-left-content">
                <div className="column-row">
                  <div className="column column-6">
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
                  <div className="column column-6">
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
                  <div className="column column-6">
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
                  <div className="column column-6">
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
            <div className="column column-4">
              <div className="featured-right-content">
                <img src={featuredImageTwo} alt="Featured Image"></img>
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

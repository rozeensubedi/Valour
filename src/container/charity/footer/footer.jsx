import React from "react"
import FooterStyle from "./footer.style"
import FooterList from "../../../common/components/footer-list"
import ListItem from "../../../common/components/list-item"
import { FaHandHoldingHeart } from "react-icons/fa"

function Footer() {
  return (
    <FooterStyle>
      <div className="site-section">
        <div className="wrapper">
          <div className="column-row mb-30">
            <div className="column column-3 column-sm-12">
              <h3>Big Hearts</h3>
              <p>
                We're curious, passionate, and committed to helping nonprofits
                learn and grow. Donate now !
              </p>
              <a href="#" className="button">
                <span>Donate Now</span>
                <FaHandHoldingHeart
                  color="var(--site-primary-color)"
                  size={18}
                />
              </a>
            </div>
            <div className="column column-3 column-sm-12">
              <FooterList
                className="footer-list"
                titleClass={"site-title site-title-medium"}
                title={"Title"}
                childElement={
                  <ul>
                    <ListItem
                      listClass={"list-item"}
                      link={"#"}
                      text={"Text"}
                    />
                  </ul>
                }
              />
            </div>
            <div className="column column-3 column-sm-12">
              <FooterList
                className="footer-list"
                titleClass={"site-title site-title-medium"}
                title={"Title"}
                childElement={
                  <ul>
                    <ListItem
                      listClass={"list-item"}
                      link={"#"}
                      text={"Text"}
                    />
                  </ul>
                }
              />
            </div>
            <div className="column column-3 column-sm-12">
              <FooterList
                className="footer-list"
                titleClass={"site-title site-title-medium"}
                title={"Title"}
                childElement={
                  <ul>
                    <ListItem
                      listClass={"list-item"}
                      link={"#"}
                      text={"Text"}
                    />
                  </ul>
                }
              />
            </div>
          </div>
          <div className="footer-bottom">
            <div className="column-row">
              <div className="column column-6">
                <span>Terms of use</span>
                <span>Privacy Environmental Policy</span>
              </div>
              <div className="column column-6">
                <p>
                  Copyright © 2024 BigHearts by Thememotiff. All Rights
                  Reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FooterStyle>
  )
}

export default Footer

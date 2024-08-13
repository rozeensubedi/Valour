import React from "react"
import FooterStyle from "./footer.style"
import FooterList from "../../../common/components/footer-list"
import ListItem from "../../../common/components/list-item"
import FooterImg from "../../../common/assets/images/crypto/header/logo.webp"

function Footer() {
  return (
    <FooterStyle>
      <div className="site-section site-footer-section">
        <div className="wrapper">
          <div className="column-row mb-40">
            <div className="column column-6 column-sm-12 mb-sm-30">
              <div className="footer-logo-image mb-30">
                <img src={FooterImg} alt="Site logo" loading="lazy"/>
              </div>
              <p>
                Discover NFTs by category, track the latest drops, and follow
                the collections you love to enjoy it!
              </p>
              <div className="social-icons"></div>
            </div>
            <div className="column column-2 column-sm-12 mb-sm-30">
              <FooterList
                className="footer-list"
                titleClass={"site-title site-title-medium"}
                title={"Title"}
                childElement={
                  <ul>
                    {" "}
                    <ListItem
                      listClass={"list-item"}
                      link={"link"}
                      text={"Content"}
                    />
                  </ul>
                }
              />
            </div>
            <div className="column column-2 column-sm-12 mb-sm-30">
              <FooterList
                className="footer-list"
                titleClass={"site-title site-title-medium"}
                title={"Title"}
                childElement={
                  <ul>
                    {" "}
                    <ListItem
                      listClass={"list-item"}
                      link={"link"}
                      text={"Content"}
                    />
                  </ul>
                }
              />
            </div>
            <div className="column column-2 column-sm-12">
              <FooterList
                className="footer-list"
                titleClass={"site-title site-title-medium"}
                title={"Title"}
                childElement={
                  <ul>
                    {" "}
                    <ListItem
                      listClass={"list-item"}
                      link={"link"}
                      text={"Content"}
                    />
                  </ul>
                }
              />
            </div>
          </div>
          <div className="footer-bottom">
            <div className="column-row">
              <div className="column column-8 column-xs-12 mb-xs-20">
                <p>Copyright 2022, All Rights Reserved by Valour</p>
              </div>
              <div className="column column-4 column-xs-12">
                <a href="#">Team</a>
                <a href="#">Privacy Policy</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FooterStyle>
  )
}

export default Footer

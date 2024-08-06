import React from "react"
import FooterStyle from "./footer.style"
import FooterList from "../../../common/components/footer-list"
import ListItem from "../../../common/components/list-item"

function Footer() {
  return (
    <FooterStyle>
      <div className="wrapper">
        <div className="column-row mb-50">
          <div className="column column-6 column-sm-12">
            <h4 className="site-title site-title-big">Fugu</h4>
            <p>
              Discover NFTs by category, track the latest drops, and follow the
              collections you love to enjoy it!
            </p>
            <div className="social-icons"></div>
          </div>
          <div className="column column-2 column-sm-12 mb-20">
            <FooterList
              className="footer-list"
              titleClass={"site-title site-title-medium"}
              title={"Title"}
              childElement={
                <>
                  {" "}
                  <ListItem
                    listClass={"list-item"}
                    link={"link"}
                    text={"Content"}
                  />
                </>
              }
            />
          </div>
          <div className="column column-2 column-sm-12 mb-20">
            <FooterList
              className="footer-list"
              titleClass={"site-title site-title-medium"}
              title={"Title"}
              childElement={
                <>
                  {" "}
                  <ListItem
                    listClass={"list-item"}
                    link={"link"}
                    text={"Content"}
                  />
                </>
              }
            />
          </div>
          <div className="column column-2 column-sm-12 mb-20">
            <FooterList
              className="footer-list"
              titleClass={"site-title site-title-medium"}
              title={"Title"}
              childElement={
                <>
                  {" "}
                  <ListItem
                    listClass={"list-item"}
                    link={"link"}
                    text={"Content"}
                  />
                </>
              }
            />
          </div>
        </div>
        <div className="divider">
          <div className="footer-bottom">
            <div className="column-row">
              <p className="column column-8 column-md-12 column-sm-12">
                &nbsp; Copyright 2022, All Rights Reserved by Wpmotiff
              </p>
              <div className="column column-4 column-md-12 column-sm-12">
                <a href="#">Team</a>

                <a  href="#">Privacy Policy</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FooterStyle>
  )
}

export default Footer

import React from "react"
import FollowOnInstagramStyle from "./follow-on-instagram.style"
import InstagramImage from "../../../common/assets/images/hotel/instagram/instagram.png"
import IgItemShowcase from "./ig-item-showcase"

function FollowOnInstagram() {
  return (
    <FollowOnInstagramStyle className="mb-50">
      <div className="wrapper">
        <div className="column-row">
          <div className="column column-4  column-sm-12">
            <IgItemShowcase />
          </div>
          <div className="column column-4 column-sm-12">
            <div className="ig-detail">
              <img src={InstagramImage} alt="Instagram official" />
              <h3 className="site-title site-title-medium">
                Follow Us On Instagram
              </h3>
              <p>Join our community to inspire your desire.</p>
            </div>
          </div>
          <div className="column column-4 column-sm-12">
            <IgItemShowcase />
          </div>
        </div>
      </div>
    </FollowOnInstagramStyle>
  )
}

export default FollowOnInstagram

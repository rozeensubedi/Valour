import React, { useEffect, useState } from "react"
import FollowOnInstagramStyle from "./follow-on-instagram.style"
import InstagramImage from "../../../common/assets/images/hotel/instagram/instagram-logo.webp"
import IgItemShowcase from "./ig-item-showcase"

function FollowOnInstagram({ instagramImages }) {
  const [instaImages, setInstaImages] = useState({})

  useEffect(() => {
    let sideAImages = []
    let sideBImages = []
    if (instagramImages) {
      instagramImages.forEach((instagramImage, index) => {
        if (index <= 3) {
          sideAImages.push(instagramImage)
        } else {
          if (index <= 7) {
            sideBImages.push(instagramImage)
          }
        }
        setInstaImages({ sideA: sideAImages, sideB: sideBImages })
      })
    }
  }, [instagramImages])

  return (
    <FollowOnInstagramStyle>
      <div className="site-section site-instgram-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4  column-sm-12">
              <IgItemShowcase images={instaImages.sideA} />
            </div>
            <div className="column column-4 column-sm-12">
              <div className="instagram-section-details text-center">
                <img src={InstagramImage} alt="Instagram official" />
                <h3 className="site-title site-title-medium">
                  Follow Us On Instagram
                </h3>
                <p>Join our community to inspire your desire.</p>
              </div>
            </div>
            <div className="column column-4 column-sm-12">
              <IgItemShowcase images={instaImages.sideB} />
            </div>
          </div>
        </div>
      </div>
    </FollowOnInstagramStyle>
  )
}

export default FollowOnInstagram

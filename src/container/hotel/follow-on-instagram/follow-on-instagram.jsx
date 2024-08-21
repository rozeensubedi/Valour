import React, { useEffect, useState } from "react"
import FollowOnInstagramStyle from "./follow-on-instagram.style"
import InstagramImage from "../../../common/assets/images/hotel/instagram/instagram-logo.webp"
import IgItemShowcase from "./ig-item-showcase"

function FollowOnInstagram({ instagramImages }) {
  const [instaImages, setInstaImages] = useState({})

  useEffect(() => {
    if (instagramImages) {
      const sideAImages = instagramImages.slice(0, 4);
      const sideBImages = instagramImages.slice(4, 8);
      setInstaImages({ sideA: sideAImages, sideB: sideBImages });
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
              <header className="section-header section-header-center">
                <img
                  src={InstagramImage}
                  alt="Instagram official"
                  loading="lazy"
                />
                <h2 className="site-title site-title-medium">
                  Follow Us On Instagram
                </h2>
                <div className="section-subtitle">
                  Join our community to inspire your desire.
                </div>
              </header>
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

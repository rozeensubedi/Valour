import React, { useEffect, useState } from "react"
import FollowOnInstagramStyle from "./follow-on-instagram.style"
import InstagramImage from "../../../common/assets/images/hotel/instagram/instagram-logo.webp"
import IgItemShowcase from "./ig-item-showcase"
import { graphql, useStaticQuery } from "gatsby"

function FollowOnInstagram() {
  const [instaImages, setInstaImages] = useState({})

  const data = useStaticQuery(graphql`
    query hotelFOI {
  allHotelJson {
    edges {
      node {
        hotelInstagramImages {
          childImageSharp {
            gatsbyImageData
          }
        }
      }
    }
  }
}
    `);

    const {hotelInstagramImages} = data.allHotelJson.edges[0].node;

  useEffect(() => {
    if (hotelInstagramImages) {
      const sideAImages = hotelInstagramImages.slice(0, 4);
      const sideBImages = hotelInstagramImages.slice(4, 8);
      setInstaImages({ sideA: sideAImages, sideB: sideBImages });
    }
  }, [hotelInstagramImages])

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

import React from "react"
import FooterStyle from "./footer.style"
import Logo from "../../../common/assets/images/hotel/header/logo-footer.webp"
import { graphql, Link, useStaticQuery } from "gatsby"

function Footer() {
  const data = useStaticQuery(graphql`
    query hotelFooter {
      allHotelJson {
        edges {
          node {
            hotelQuickLinks {
              link
              title
            }
            hotelExtraLinks {
              link
              title
            }
            hotelAddress
            hotelNumber
          }
        }
      }
    }
  `);

  const {hotelQuickLinks, hotelExtraLinks, hotelAddress, hotelNumber} = data.allHotelJson.edges[0].node;

  return (
    <FooterStyle>
      <div className="footer-section">
        <div className="footer-top">
          <div className="wrapper">
            <div className="column-row">
              <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
                <div className="footer-branding mb-15">
                  <Link to="/" className="brand-logo">
                    <img src={Logo} alt="Hotel"></img>
                  </Link>
                </div>
                <p>
                  {/* Dicta sunt explicabo. Nemo enim ipsam volup tatem quia
                  voluptas sit aspernaturaut odit aut fugit, sed quia. */}
                  Discover the perfect blend of style and relaxation at Valour.
                  Your unforgettable getaway starts here.
                </p>
                {/* <p>Social Links</p> */}
              </div>
              <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
                <h2 className="site-title site-title-medium mb-10">
                  Quick Links
                </h2>
                <ul>
                  {hotelQuickLinks.length > 0 &&
                    hotelQuickLinks.map(({ title, link }, index) => {
                      return (
                        <li key={`${title}-${index}`}>
                          <a
                            href={link}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            {title}
                          </a>
                        </li>
                      )
                    })}
                </ul>
              </div>
              <div className="column column-3 column-sm-6 column-xs-12 mb-sm-30">
                <h2 className="site-title site-title-medium mb-10">Extras</h2>
                <ul>
                  {hotelExtraLinks.length > 0 &&
                    hotelExtraLinks.map(({ title, link }, index) => {
                      return (
                        <li key={`${title}-${index}`}>
                          <a
                            href={link}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            {title}
                          </a>
                        </li>
                      )
                    })}
                </ul>
              </div>
              <div className="column column-3 column-sm-6 column-xs-12">
                <h2 className="site-title site-title-medium mb-10">Address</h2>
                <span className="mb-20">{hotelAddress}</span>
                <span> {hotelNumber}</span>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p> &copy; Valour is Proudly Owned by WpMotif</p>
        </div>
      </div>
    </FooterStyle>
  )
}

export default Footer

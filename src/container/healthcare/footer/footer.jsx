import React from "react"
import FooterStyleWrapper from "./footer.style.js"
import { IoIosArrowForward } from "react-icons/io"
import LogoImg from "../../../common/assets/images/healthcare/logo/healtcare-logo-light.webp"
import FooterBlogItem from "./footer-blog-item/footer-blog-item.jsx"
import { graphql, Link, useStaticQuery } from "gatsby"
  import { socialIcons } from "../../../common/data/social-icons.js"

function Footer() {
  const data = useStaticQuery(graphql`
    query healthcareFooter {
      allHealthcareJson {
        edges {
          node {
            healthcareSocialLinks {
              link
              name
            }
            healthcareNavbar {
              link
              title
            }
            healthcareBlogs {
              animationAttribute
              author
              content
              description
              date
              link
              tags
              title
              image {
                publicURL
              }
            }
            healthcarePopularServices {
              link
              title
            }
            healthcareBasicInfo {
              icon
              text
            }
          }
        }
      }
    }
  `)

  const {
    healthcareNavbar,
    healthcareBlogs,
    healthcarePopularServices,
    healthcareBasicInfo,
    healthcareSocialLinks,
  } = data.allHealthcareJson.edges[0].node

  return (
    <FooterStyleWrapper>
      <div className="site-footer-section">
        <div className="wrapper">
          <div className="column-row mb-20">
            <div className="column column-4 column-md-6 column-sm-6 column-xs-12">
              <div className="footer-section-content">
                <div className="footer-branding mb-30">
                  <Link to="/" className="brand-logo">
                    <img src={LogoImg} alt="Heathcare Logo"></img>
                  </Link>
                </div>
                <p>
                  Subscribe to our newsletter today to receive latest news
                  administrate cost effective for tactical data.
                </p>
                <ul>
                  {healthcareBasicInfo &&
                    healthcareBasicInfo.map(({ icon, text }, index) => {
                      const Icon = socialIcons[icon]
                      return (
                        <li key={`${text}-${index}`}>
                          {Icon()}
                          {text}
                        </li>
                      )
                    })}
                </ul>
              </div>
            </div>
            <div className="column column-2 column-md-6 column-sm-6 column-xs-12">
              <div className="links-wrapper">
                <h3 className="site-title site-title-medium">Quick Links</h3>
                <ul>
                  {healthcareNavbar &&
                    healthcareNavbar.map(({ title, link }, index) => {
                      return (
                        <li key={`navItem-${index}`}>
                          {" "}
                          <Link to={link}>
                            <IoIosArrowForward />
                            {title}
                          </Link>
                        </li>
                      )
                    })}
                </ul>
              </div>
            </div>
            <div className="column column-2 column-md-6 column-sm-6 column-xs-12">
              <div className="links-wrapper">
                <h3 className="site-title site-title-medium">
                  Popular Service
                </h3>
                <ul>
                  {healthcarePopularServices &&
                    healthcarePopularServices.map(({ link, title }, index) => {
                      return (
                        <li key={`${title}-${index}`}>
                          <Link to={link}>
                            <IoIosArrowForward /> {title}
                          </Link>
                        </li>
                      )
                    })}
                </ul>
              </div>
            </div>
            <div className="column column-4 column-md-6 column-sm-6 column-xs-12">
              <div className="recent-posts">
                <h3 className="site-title site-title-medium">Recent Posts</h3>
                {healthcareBlogs &&
                  healthcareBlogs
                    .slice(0, 2)
                    .map(
                      (
                        {
                          title,
                          link,
                          date,
                          author,
                          tags,
                          image,
                          content,
                          description,
                        },
                        index
                      ) => {
                        const newImage = image.publicURL;
                        return (
                          <FooterBlogItem
                            key={`footerblog-${index}`}
                            index={index}
                            link={link}
                            image={newImage}
                            title={title}
                            date={date}
                            description={description}
                          />
                        )
                      }
                    )}
              </div>
            </div>
          </div>
          <div className="column-row">
            <div className="column column-12">
              <div className="footer-bottom-area">
                <p>
                  Copyright {new Date().getFullYear()} <strong>Valour</strong>.
                  All Rights Reserved.
                </p>
                <ul className="social-links-wrapper">
                  {healthcareSocialLinks &&
                    healthcareSocialLinks.map(({ link, name }, index) => {
                      const Icon = socialIcons[name.toLowerCase()]
                      return (
                        <li key={`socialLinkFooter-${index}`}>
                          <a href={link} aria-label={`${name}-icon`}>
                            {Icon ? Icon() : null}
                          </a>
                        </li>
                      )
                    })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FooterStyleWrapper>
  )
}

export default Footer

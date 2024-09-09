import { Link } from "gatsby"
import React from "react"
import { socialIcons } from "../../../../common/data/social-icons"

function TeamItem({ name, designation, image, socialLinks }) {
  return (
    <>
      <div className="team-content-detail mb-20">
        <div className="team-detail-title">
          <h3 className="site-title site-title-medium">{name}</h3>
          <p>{designation}</p>
        </div>
        <div className="team-social-icon">
          <span className="social-icon"></span>
          <div className="social-icons-list">
            {socialLinks &&
              socialLinks.map(({ link, text }, index) => {
                const Icon = socialIcons[text.toLowerCase()]

                return (
                  <Link key={`${text}-${index}`} to={link}>
                    {Icon && <Icon />}
                  </Link>
                )
              })}
          </div>
        </div>
      </div>
      <div className="team-content-image">
        <img src={image.images.fallback.src} alt={`Profile of ${name}`} />
      </div>
    </>
  )
}

export default TeamItem

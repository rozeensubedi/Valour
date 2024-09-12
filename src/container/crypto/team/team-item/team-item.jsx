import React from "react"
import TeamItemStyle from "./team-item.style.js"
import { socialIcons } from "../../../../common/data/social-icons.js"

function TeamItem({ image, name, designation, socialLinkOne, socialLinkTwo }) {
  return (
    <TeamItemStyle className="team-content-detail text-center">
      <div className="team-image-content mb-15">
        <img
          src={image.images.fallback.src}
          alt="Team Memeber"
          loading="lazy"
        />
      </div>
      <div className="team-content-info">
        <h3 className="site-title site-title-medium mb-10">{name}</h3>
        <span>{designation}</span>
      </div>
      <div className="team-social-icons">
        <div className="social-left">
          {socialLinkOne &&
            socialLinkOne.map((socialItem, index) => {
              const Icon = socialIcons[socialItem.text.toLowerCase()]
              return (
                <span key={`${socialItem.link}- ${index}`}>
                  <a
                    href={socialItem.link}
                    aria-label={`Visit ${socialItem.link} profile`}
                  >
                    {Icon && <Icon />}
                  </a>
                </span>
              )
            })}
        </div>
        <div className="social-right">
          {socialLinkTwo &&
            socialLinkTwo.map((socialItem, index) => {
              const Icon = socialIcons[socialItem.text.toLowerCase()]
              return (
                <span
                key={`${socialItem.text}-${index}`}
                >
                  <a

                    href={socialItem.link}
                    aria-label={`Visit ${socialItem.link} profile`}
                  >
                    {Icon && <Icon />}
                  </a>
                </span>
              )
            })}
        </div>
      </div>
    </TeamItemStyle>
  )
}

export default TeamItem

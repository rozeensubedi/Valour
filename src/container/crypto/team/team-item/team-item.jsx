import React from "react"
import { FaStar } from "react-icons/fa"
import TeamItemStyle from "./team-item.style.js"

function TeamItem({ image, name, designation, socialLinkOne, socialLinkTwo, rating }) {

  
  return (
    <TeamItemStyle className="team-content-detail text-center">
      <div className="team-image-content">
        <img src={image} alt="Team Memeber" loading="lazy" />
      </div>
      <div className="team-content-info">
        <h3 className="site-title site-title-small mb-10">{name}</h3>
        <span>{designation}</span>
      </div>
      <div className="team-social-icons">
        <div className="social-left">
            {socialLinkOne &&
              socialLinkOne.map((socialItem, index) => {
                return <span key={`${socialItem.link}- ${index}`}><a href={socialItem.link} aria-label={`Visit ${socialItem.link} profile`}>{socialItem.icon}</a></span>
              })}
        
        </div>
        <span className="social-trigger">+</span>
        <div className="social-right">
        {socialLinkTwo &&
              socialLinkTwo.map((socialItem, index) => {
                return <span><a href={socialItem.link} aria-label={`Visit ${socialItem.link} profile`}>{socialItem.icon}</a></span>
              })}
        </div>
      </div>
      <div className="team-rating">
        <FaStar color="var(--site-primary-color)" />
        <span>{rating}</span>
      </div>
    </TeamItemStyle>
  )
}

export default TeamItem

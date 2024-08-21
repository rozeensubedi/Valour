import React from "react"
import { FaShareAlt } from "react-icons/fa"

function TeamItem({ name, designation, image, socialLinks }) {
  return (
    <>
      <div className="team-content-detail mb-20">
        <div className="team-detail-title">
          <h3 className="site-title site-title-medium">{name}</h3>
          <p>{designation}</p>
        </div>
        <div className="team-social-share">
          <span>
            <FaShareAlt size={25} color="var(--site-alt-text-color)" />
          </span>
        </div>
      </div>
      <div className="team-content-image">
        <img src={image} alt={`Profile picture of ${name}`} />
      </div>
    </>
  )
}

export default TeamItem

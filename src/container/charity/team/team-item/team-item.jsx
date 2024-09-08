import { Link } from "gatsby"
import React from "react"
import { FaPlus } from "react-icons/fa"
import { FaFacebookF, FaInstagram, FaPinterestP, FaXTwitter  } from "react-icons/fa6"

function TeamItem({ name, designation, image, socialLinks }) {
  return (
    <>
      <div className="team-content-detail mb-20">
        <div className="team-detail-title">
          <h3 className="site-title site-title-medium">{name}</h3>
          <p>{designation}</p>
        </div>
        <div className="team-social-icon">
          <span className="social-icon">
          </span>
          <div className="social-icons-list">
            <Link to="https://www.facebook.com"><FaFacebookF /></Link>
            <Link to="https://www.facebook.com"><FaXTwitter /></Link>
            <Link to="https://www.facebook.com"><FaInstagram /></Link>
            <Link to="https://www.facebook.com"><FaPinterestP /></Link>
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

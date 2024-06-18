import React from "react"
import Img from "../../../common/assets/images/hosting/team/team-1.jpg"
import { IoShareSocialSharp } from "react-icons/io5"
import { FaFacebookF } from "react-icons/fa6"
import { FaXTwitter } from "react-icons/fa6"
import { FaInstagram } from "react-icons/fa6"

function TeamCard() {
  return (
    <div className="column column-3 column-md-6 column-sm-12">
      <div className="team-section-content">
        <div className="team-section-image">
          <img src={Img} alt="This is a portfolio image" />
        </div>
        <div className="team-section-detail">
          <div className="team-name-info">
            <h3 className="site-title site-title-noraml">Mike hardson</h3>
            <span>Senior Developer</span>
          </div>
          <div className="team-share-icon">
            <IoShareSocialSharp size={20} color="#fff" />
            <div className="share-icons">
              <FaInstagram size={20} color="#333" />
              <FaXTwitter size={20} color="#333" />
              <FaFacebookF size={20} color="#333" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeamCard

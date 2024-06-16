import React from "react"
import Img from "../../../common/assets/images/hosting/team/team-1.jpg"
import { IoShareSocialSharp } from "react-icons/io5"

function TeamCard() {
  return (
    <div className="column column-3 column-md-6 column-sm-12">
      <div className="card-container">
        <img
          className="card-container-image"
          src={Img}
          alt="This is a portfolio image"
        />
        <div className="card-content">
          <div className="column-row">
            <div className="column column-8">
              <div className="card-content-info">
                <span>Senior Developer</span>
                <h3>Mike hardson</h3>
              </div>
            </div>
            <div className="column column-3">
              <div className="share-icon-wrapper">
                <IoShareSocialSharp size={20} color="#fff" />
                <div className="share-icons">
                  <IoShareSocialSharp size={20} color="#333" />
                  <IoShareSocialSharp size={20} color="#333" />
                  <IoShareSocialSharp size={20} color="#333" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeamCard

import React from "react"
import { IoLogoInstagram } from "react-icons/io5"
import { IoIosHeartEmpty } from "react-icons/io"
import IgShowcaseImage1 from "../../../../common/assets/images/hotel/instagram/instagram-image-one.webp"
import IgImageWrapperStyle from "./ig-image-wrapper.style"

function IgImageWrapper() {
  return (
    <IgImageWrapperStyle>
      <div className="ig-image-wrapper">
        <a href="https://www.instagram.com" target="_blank">
          <img src={IgShowcaseImage1} alt="instagram showcase" loading="lazy" />
        </a>
        <span className="image-likes">
          120 <IoIosHeartEmpty size={20}/>
        </span>
        <span className="ig-logo">
          <IoLogoInstagram size={25} />
        </span>
      </div>
    </IgImageWrapperStyle>
  )
}

export default IgImageWrapper

import React from "react"
import { IoLogoInstagram } from "react-icons/io5"
import { IoIosHeartEmpty } from "react-icons/io"
import IgImageWrapperStyle from "./ig-image-wrapper.style"

function IgImageWrapper({image, alt}) {
  return (
    <IgImageWrapperStyle>
      <div className="ig-image-wrapper">
        <a href="https://www.instagram.com" target="_blank"
          rel="noopener noreferrer">
          {/* <GatsbyImage image={image} alt={alt} loading="lazy" /> */}
          <img src={image.images.fallback.src} alt={alt} />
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

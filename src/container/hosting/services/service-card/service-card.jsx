import React from "react"
import { IoIosArrowRoundForward } from "react-icons/io"
import ServiceCardStyle from "./service-card.style"

function ServiceCard({
  title,
  classes,
  img,
  paragraphContent,
  contentTitle,
  footerTitle,
  buttonText,
  buttonLink,
}) {
  return (
   <ServiceCardStyle className={classes}>
      <div className="service-section-content">
        {title && <h3 className="site-title site-title-medium">{title}</h3>}
        <div className="service-content-details">
          {img && (
            <div className="service-content-image">
              {/* <GatsbyImage image={img} alt="service-content"/> */}
              {/* <img src={img.images.fallback.src} alt="service-content" loading="lazy"/> */}
              <img src={img}/>
            </div>
          )}

          <div className="service-content-info">
            {contentTitle && (
              <h3 className="site-title site-title-medium">{contentTitle}</h3>
            )}
            {paragraphContent && <p>{paragraphContent}</p>}
            {footerTitle && (
              <span className="service-pricing">
                Starting at: <span>$20.00/mo</span>
              </span>
            )}
            {buttonText && (
              <a className="service-button" href={buttonLink}>
                <span>{buttonText}</span>
                <IoIosArrowRoundForward size={25} />
              </a>
            )}
          </div>
        </div>
      </div>
   </ServiceCardStyle>
  )
}

export default ServiceCard

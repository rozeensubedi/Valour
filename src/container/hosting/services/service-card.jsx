import React from "react"
import { IoIosArrowRoundForward } from "react-icons/io"

function ServiceCard({
  title,
  classes,
  img,
  paragraphContent,
  contentTitle,
  footerTitle,
  footerTitleSpan,
  buttonText,
  buttonLink,
}) {
  return (
    <div className={classes}>
      <div className="site-wrapper site-card">
        {title && <h6 className="card-title">{title}</h6>}
        <div className="column-row site-card-content-wrapper">
          {img && <div className="column column-2">{img}</div>}

          <div className="column-9">
            <div className="site-card-content">
              {contentTitle && (
                <h6 className="content-title">{contentTitle}</h6>
              )}
              {paragraphContent && <p className="">{paragraphContent}</p>}
            </div>
          </div>
        </div>
        {footerTitle && (
          <h6 className="footer-title">
            Starting at: <span>$20.00/mo</span>
          </h6>
        )}
        {buttonText && (
          <a className="site-card-button" href={buttonLink}>
            <span>{buttonText}</span>
            <IoIosArrowRoundForward size={25}/>
          </a>
        )}
      </div>
    </div>
  )
}

export default ServiceCard

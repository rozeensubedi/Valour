import React from 'react'
import ContentImageStyle from './content-image.style'

function ContentImage({image}) {
  return (
    <ContentImageStyle>
    <div className="faq-content-image">
    <img src={image} alt="FAQ Placeholder" loading="lazy"/>
  </div>
  <div className="experince-year">
    <span className="experince-number">5+</span>
    <span className="experince-title">Year Experince</span>
  </div>
    </ContentImageStyle>
  )
}

export default ContentImage
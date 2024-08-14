import React from 'react'

function StartedContentInfo({image, title, content}) {
  return (
    <div className="started-content-info">
    <img src={image} alt='started-content-alt' loading='lazy'/>
    <div className="started-content-detail">
      <h3 className="site-title site-title-xs-small mb-10">
        {title}
      </h3>
      <p>
      {content}
      </p>
    </div>
  </div>
  )
}

export default StartedContentInfo
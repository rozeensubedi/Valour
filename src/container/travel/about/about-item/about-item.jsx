import React from "react"

function AboutItem({image, title, content}) {
  return (
    <div className="column-row mb-20">
      <div className="column column-3 column-md-2 column-xs-12 mb-xs-10">
        <div className="features-image">
          <img src={image} alt={title} />
        </div>
      </div>
      <div className="column column-9 column-md-10 column-xs-12">
        <div className="features-details">
          <h4 className="site-title site-title-medium">{title}</h4>
          <p>
          {content}
          </p>
        </div>
      </div>
    </div>
  )
}

export default AboutItem
